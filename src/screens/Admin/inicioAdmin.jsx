import Entrada from '../../components/Entrada';
import React, { useCallback, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  ActivityIndicator,
  Image,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Bell,
  CalendarCheck,
  CalendarDays,
  Clock,
  Stethoscope,
  Users,
  Inbox,
} from 'lucide-react-native';

import { useAuth } from '../../context/authContext';
import { useDashboard } from '../../context/DashboardContext';
import { api } from '../../services/api';
import { styles, cores } from '../../styles/Admin/inicioAdmin';

const INDICADORES = [
  { chave: 'consultasPendentes', icone: Clock, rotulo: 'Consultas pendentes', tom: 'alerta' },
  { chave: 'medicosAtivos', icone: Stethoscope, rotulo: 'Médicos ativos', tom: 'marca' },
  { chave: 'pacientesCadastrados', icone: Users, rotulo: 'Pacientes cadastrados', tom: 'marca' },
];

const ATALHOS = [
  { id: 'consultas', icone: CalendarDays, rotulo: 'Consultas', rota: 'GerenciarConsultas' },
  { id: 'solicitacoes', icone: Inbox, rotulo: 'Solicitações', rota: 'GerenciarSolicitacoes' },
  { id: 'pacientes', icone: Users, rotulo: 'Pacientes', rota: 'GerenciarPacientes' },
];

/* ---------- Cores de cada status e de cada tom de indicador ---------- */
const STATUS = {
  agendado: { rotulo: 'Confirmada', cor: cores.verde, fundo: cores.verdeFundo },
  pendente: { rotulo: 'Pendente', cor: cores.ambar, fundo: cores.ambarFundo },
};

const TONS = {
  marca: { cor: cores.marca, fundo: cores.marcaFundo },
  alerta: { cor: cores.ambar, fundo: cores.ambarFundo },
};

/* ---------- Funções de apoio ---------- */
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function obterSaudacao() {
  const hora = new Date().getHours();
  if (hora < 12) return 'Bom dia';
  if (hora < 18) return 'Boa tarde';
  return 'Boa noite';
}

function obterDataHoje() {
  const hoje = new Date();
  return `${DIAS[hoje.getDay()]}, ${hoje.getDate()} ${MESES[hoje.getMonth()]}`;
}

function obterIniciais(nome) {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase();
}

/* ---------- Componentes reutilizáveis ---------- */
function TituloSecao({ titulo, detalhe, acao, aoPressionar }) {
  return (
    <View style={styles.secaoCabecalho}>
      <Text style={styles.secaoTitulo}>{titulo}</Text>

      {detalhe ? <Text style={styles.secaoDetalhe}>{detalhe}</Text> : null}

      {acao ? (
        <TouchableOpacity onPress={aoPressionar} activeOpacity={0.7}>
          <Text style={styles.secaoLink}>{acao}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

function CartaoIndicador({ icone: Icone, valor, rotulo, tom }) {
  const cor = TONS[tom] || TONS.marca;

  return (
    <View style={styles.indicador}>
      <View style={[styles.indicadorIcone, { backgroundColor: cor.fundo }]}>
        <Icone size={18} color={cor.cor} strokeWidth={2.2} />
      </View>
      <Text style={styles.indicadorValor}>{valor}</Text>
      <Text style={styles.indicadorRotulo} numberOfLines={2}>{rotulo}</Text>
    </View>
  );
}

function Atalho({ icone: Icone, rotulo, aoPressionar }) {
  return (
    <TouchableOpacity
      style={styles.atalho}
      onPress={aoPressionar}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
    >
      <View style={styles.atalhoIcone}>
        <Icone size={22} color={cores.marca} strokeWidth={2} />
      </View>
      <Text style={styles.atalhoTexto} numberOfLines={1}>{rotulo}</Text>
    </TouchableOpacity>
  );
}

function ConsultaItem({ consulta, ultimo, aoPressionar }) {
  const status = STATUS[consulta.status];

  return (
    <TouchableOpacity
      style={[styles.item, !ultimo && styles.itemBorda]}
      onPress={aoPressionar}
      activeOpacity={0.7}
    >
      <Text style={styles.itemHorario}>{consulta.horario}</Text>

      <View style={[styles.itemLinha, { backgroundColor: status.cor }]} />

      <View style={styles.itemTextos}>
        <Text style={styles.itemPaciente} numberOfLines={1}>{consulta.nome_paciente}</Text>
        <Text style={styles.itemMedico} numberOfLines={1}>{consulta.nome_medico}</Text>
      </View>

      <View style={[styles.status, { backgroundColor: status.fundo }]}>
        <Text style={[styles.statusTexto, { color: status.cor }]}>{status.rotulo}</Text>
      </View>
    </TouchableOpacity>
  );
}

/* ---------- Tela ---------- */
export default function HomeAdmin({ navigation }) {
  const { usuario } = useAuth();
  const { indicadores, temIndicadores, loading, error, atualizarDashboard } = useDashboard();
  const nomeAdmin = usuario?.nome?.trim() || 'Administrador';
  const primeiroNome = nomeAdmin.split(/\s+/)[0];
  const fotoPerfil = usuario?.foto_perfil ?? usuario?.foto;
  const [fotoComErro, setFotoComErro] = useState(null);
  const placeholder = loading ? '…' : '—';

  const [proximasConsultas, setProximasConsultas] = useState(null);
  const [carregandoConsultas, setCarregandoConsultas] = useState(true);
  const [erroConsultas, setErroConsultas] = useState(null);
  const requisicaoConsultas = useRef(null);

  const buscarProximasConsultas = useCallback(async () => {
    if (requisicaoConsultas.current) return;

    const controlador = new AbortController();
    const { signal } = controlador;
    requisicaoConsultas.current = controlador;
    setCarregandoConsultas(true);
    setErroConsultas(null);

    try {
      const { data } = await api.get('/agendamentos', {
        params: { proximos_hoje: 'true' },
        signal,
      });
      if (signal.aborted) return;

      if (!Array.isArray(data) || !data.every((consulta) =>
        typeof consulta?.horario === 'string' && Object.hasOwn(STATUS, consulta.status)
      )) {
        throw new Error('Resposta inesperada do servidor.');
      }

      setProximasConsultas(data);
    } catch {
      if (!signal.aborted) {
        setErroConsultas('Não foi possível carregar as próximas consultas.');
      }
    } finally {
      if (!signal.aborted) {
        requisicaoConsultas.current = null;
        setCarregandoConsultas(false);
      }
    }
  }, []);

  useFocusEffect(useCallback(() => {
    buscarProximasConsultas();
    return () => {
      requisicaoConsultas.current?.abort();
      requisicaoConsultas.current = null;
    };
  }, [buscarProximasConsultas]));

  useFocusEffect(useCallback(() => {
    atualizarDashboard();
  }, [atualizarDashboard]));

  const abrirTela = (rota, parametros) => {
    if (rota === 'GerenciarConsultas' || rota === 'GerenciarSolicitacoes' || rota === 'GerenciarPacientes') {
      navigation.navigate(rota, parametros);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={cores.marca} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ---------- Cabeçalho ---------- */}
        <View style={styles.header}>
          <View style={styles.headerEsquerda}>
            {fotoPerfil && fotoComErro !== fotoPerfil ? (
              <Image
                source={{ uri: fotoPerfil }}
                style={styles.avatar}
                resizeMode="cover"
                onError={() => setFotoComErro(fotoPerfil)}
              />
            ) : (
              <View style={styles.avatar}>
                <Text style={styles.avatarTexto}>{obterIniciais(nomeAdmin)}</Text>
              </View>
            )}

            <View style={styles.headerTextos}>
              <Text style={styles.saudacao}>{obterSaudacao()},</Text>
              <Text style={styles.nomeAdmin} numberOfLines={1}>{primeiroNome}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.botaoNotificacao}
            onPress={() => abrirTela('Notificacoes')}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Notificações"
          >
            <Bell size={20} color="#FBE3B8" strokeWidth={2} />
            <View style={styles.pontoNotificacao} />
          </TouchableOpacity>
        </View>

        {/* ---------- Resumo do dia ---------- */}
        <Entrada ordem={0}>
        <View style={styles.secao}>
          <TituloSecao titulo="Resumo do dia" detalhe={obterDataHoje()} />

          <View style={styles.destaque}>
            <View style={styles.destaqueCirculoGrande} />
            <View style={styles.destaqueCirculoPequeno} />

            <View>
              <Text style={styles.destaqueRotulo}>Consultas agendadas</Text>
              <Text style={styles.destaqueValor}>
                {temIndicadores ? indicadores.consultasHoje : placeholder}
              </Text>
              <Text style={styles.destaqueLegenda}>para hoje</Text>
            </View>

            <View style={styles.destaqueIcone}>
              <CalendarCheck size={28} color={cores.branco} strokeWidth={2} />
            </View>
          </View>

          <View style={styles.indicadores}>
            {INDICADORES.map(({ chave, ...item }) => (
              <CartaoIndicador
                key={chave}
                {...item}
                valor={temIndicadores ? indicadores[chave] : placeholder}
              />
            ))}
          </View>

          {error ? (
            <View style={styles.resumoErro}>
              <Text style={styles.secaoDetalhe} accessibilityRole="alert" accessibilityLiveRegion="polite">
                {error}
              </Text>
              <TouchableOpacity accessibilityRole="button" onPress={atualizarDashboard}>
                <Text style={styles.secaoLink}>Tentar novamente</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
        </Entrada>

        {/* ---------- Atalhos ---------- */}
        <Entrada ordem={1}>
        <View style={styles.secao}>
          <TituloSecao titulo="Acesso rápido" />

          <View style={styles.atalhos}>
            {ATALHOS.map((item) => (
              <Atalho
                key={item.id}
                icone={item.icone}
                rotulo={item.rotulo}
                aoPressionar={() => abrirTela(item.rota)}
              />
            ))}
          </View>
        </View>
        </Entrada>

        {/* ---------- Próximas consultas ---------- */}
        <Entrada ordem={2}>
        <View style={styles.secao}>
          <TituloSecao
            titulo="Próximas consultas"
            acao="Ver todas"
            aoPressionar={() => abrirTela('GerenciarConsultas')}
          />

          <View style={styles.lista}>
            {proximasConsultas?.map((consulta, index) => (
              <ConsultaItem
                key={consulta.id}
                consulta={consulta}
                ultimo={index === proximasConsultas.length - 1 && !erroConsultas}
                aoPressionar={() => abrirTela('DetalheConsulta', { id: consulta.id })}
              />
            ))}

            {carregandoConsultas && proximasConsultas === null ? (
              <View style={styles.listaEstado}>
                <ActivityIndicator size="small" color={cores.marca} accessibilityLabel="Carregando próximas consultas" />
              </View>
            ) : null}

            {proximasConsultas?.length === 0 && !erroConsultas ? (
              <View style={styles.listaEstado}>
                <Text style={styles.secaoDetalhe}>Não há mais consultas agendadas para hoje.</Text>
              </View>
            ) : null}

            {erroConsultas ? (
              <View style={styles.listaEstado}>
                <Text style={styles.secaoDetalhe} accessibilityRole="alert" accessibilityLiveRegion="polite">
                  {erroConsultas}
                </Text>
                <TouchableOpacity accessibilityRole="button" onPress={buscarProximasConsultas}>
                  <Text style={styles.secaoLink}>Tentar novamente</Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </View>
        </View>
        </Entrada>
      </ScrollView>
    </SafeAreaView>
  );
}
