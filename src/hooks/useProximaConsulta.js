import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/authContext';
import { api } from '../services/api';

const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export function useProximaConsulta() {
  const { token } = useAuth();
  const [estado, setEstado] = useState(null);

  useFocusEffect(useCallback(() => {
    if (!token) return;
    const controlador = new AbortController();
    const { signal } = controlador;
    setEstado(null);

    async function buscar() {
      try {
        const { data } = await api.get('/agendamentos', { params: { proxima: 'true' }, signal });
        if (signal.aborted) return;
        if (!Array.isArray(data)) throw new Error('Resposta inesperada.');
        const [item] = data;
        if (!item) {
          setEstado({ token, mensagem: 'Você não possui consultas agendadas no momento.' });
          return;
        }

        // A data local já vem do banco. UTC serve apenas para calcular o dia da semana.
        const [ano, mes, dia] = item.data_local.split('-').map(Number);
        const semana = new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
        const pendente = item.status === 'pendente';
        setEstado({
          token,
          consulta: {
            ...item,
            dia: String(dia).padStart(2, '0'),
            mes: MESES[mes - 1],
            dataFormatada: `${DIAS[semana]}, ${String(dia).padStart(2, '0')} ${MESES[mes - 1]}`,
            rotulo: pendente ? 'Pendente' : 'Confirmada',
            fundoStatus: pendente ? { backgroundColor: '#FEF3C7' } : undefined,
            pontoStatus: pendente ? { backgroundColor: '#F59E0B' } : undefined,
            textoStatus: pendente ? { color: '#B45309' } : undefined,
          },
        });
      } catch {
        if (!signal.aborted) setEstado({ token, mensagem: 'Não foi possível carregar a próxima consulta.' });
      }
    }

    buscar();
    return () => controlador.abort();
  }, [token]));

  const atual = estado?.token === token ? estado : null;
  return { consulta: atual?.consulta, mensagem: atual?.mensagem, carregando: !!token && !atual };
}
