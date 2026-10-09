import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  Bell,
  CalendarCheck,
  CalendarDays,
  Clock,
  Stethoscope,
  Users,
  BarChart3,
} from 'lucide-react-native';

// AJUSTE o caminho conforme a pasta onde você salvar o homeAdmin.js
import { styles, cores } from '../../styles/Admin/inicioAdmin';

/* ---------- Dados fictícios (serão trocados pelos dados reais depois) ---------- */
const ADMIN = { nome: 'Carla Mendes' };

const AGENDADAS_HOJE = 24;

const INDICADORES = [
  { id: 'pendentes', icone: Clock, valor: 6, rotulo: 'Consultas pendentes', tom: 'alerta' },
  { id: 'medicos', icone: Stethoscope, valor: 12, rotulo: 'Médicos ativos', tom: 'azul' },
  { id: 'pacientes', icone: Users, valor: 348, rotulo: 'Pacientes cadastrados', tom: 'azul' },
];

// "rota" é o nome da tela que será aberta quando a navegação for ligada
const ATALHOS = [
  { id: 'consultas', icone: CalendarDays, rotulo: 'Consultas', rota: 'Consultas' },
  { id: 'pacientes', icone: Users, rotulo: 'Pacientes', rota: 'Pacientes' },
  { id: 'medicos', icone: Stethoscope, rotulo: 'Médicos', rota: 'Medicos' },
  { id: 'relatorios', icone: BarChart3, rotulo: 'Relatórios', rota: 'Relatorios' },
];

const PROXIMAS_CONSULTAS = [
  { id: '1', horario: '08:30', paciente: 'Mariana Souza', medico: 'Dr. Rafael Almeida', status: 'confirmada' },
  { id: '2', horario: '09:15', paciente: 'João Pereira', medico: 'Dra. Helena Costa', status: 'andamento' },
  { id: '3', horario: '10:00', paciente: 'Beatriz Lima', medico: 'Dr. Rafael Almeida', status: 'pendente' },
  { id: '4', horario: '10:45', paciente: 'Carlos Nogueira', medico: 'Dr. Marcos Tavares', status: 'confirmada' },
  { id: '5', horario: '11:30', paciente: 'Ana Clara Ribeiro', medico: 'Dra. Helena Costa', status: 'pendente' },
];

/* ---------- Cores de cada status e de cada tom de indicador ---------- */
const STATUS = {
  confirmada: { rotulo: 'Confirmada', cor: cores.verde, fundo: cores.verdeFundo },
  pendente: { rotulo: 'Pendente', cor: cores.ambar, fundo: cores.ambarFundo },
  andamento: { rotulo: 'Em andamento', cor: cores.azul, fundo: cores.azulClaro },
};

const TONS = {
  azul: { cor: cores.azul, fundo: cores.azulFundo },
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
  const cor = TONS[tom] || TONS.azul;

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
        <Icone size={22} color={cores.azul} strokeWidth={2} />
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
        <Text style={styles.itemPaciente} numberOfLines={1}>{consulta.paciente}</Text>
        <Text style={styles.itemMedico} numberOfLines={1}>{consulta.medico}</Text>
      </View>

      <View style={[styles.status, { backgroundColor: status.fundo }]}>
        <Text style={[styles.statusTexto, { color: status.cor }]}>{status.rotulo}</Text>
      </View>
    </TouchableOpacity>
  );
}

/* ---------- Tela ---------- */
export default function HomeAdmin({ navigation }) {

  // Único ponto de navegação da tela. Quando as telas existirem,
  // basta descomentar a linha abaixo (os nomes das rotas estão nos dados acima).
  const abrirTela = (rota, parametros) => {
    // navigation.navigate(rota, parametros);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ---------- Cabeçalho ---------- */}
        <View style={styles.header}>
          <View style={styles.headerEsquerda}>
            <View style={styles.avatar}>
              <Text style={styles.avatarTexto}>{obterIniciais(ADMIN.nome)}</Text>
            </View>

            <View style={styles.headerTextos}>
              <Text style={styles.saudacao}>{obterSaudacao()},</Text>
              <Text style={styles.nomeAdmin} numberOfLines={1}>{ADMIN.nome}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.botaoNotificacao}
            onPress={() => abrirTela('Notificacoes')}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Notificações"
          >
            <Bell size={20} color={cores.texto} strokeWidth={2} />
            <View style={styles.pontoNotificacao} />
          </TouchableOpacity>
        </View>

        {/* ---------- Resumo do dia ---------- */}
        <View style={styles.secao}>
          <TituloSecao titulo="Resumo do dia" detalhe={obterDataHoje()} />

          <View style={styles.destaque}>
            <View style={styles.destaqueCirculoGrande} />
            <View style={styles.destaqueCirculoPequeno} />

            <View>
              <Text style={styles.destaqueRotulo}>Consultas agendadas</Text>
              <Text style={styles.destaqueValor}>{AGENDADAS_HOJE}</Text>
              <Text style={styles.destaqueLegenda}>para hoje</Text>
            </View>

            <View style={styles.destaqueIcone}>
              <CalendarCheck size={28} color={cores.branco} strokeWidth={2} />
            </View>
          </View>

          <View style={styles.indicadores}>
            {INDICADORES.map((item) => (
              <CartaoIndicador key={item.id} {...item} />
            ))}
          </View>
        </View>

        {/* ---------- Atalhos ---------- */}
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

        {/* ---------- Próximas consultas ---------- */}
        <View style={styles.secao}>
          <TituloSecao
            titulo="Próximas consultas"
            acao="Ver todas"
            aoPressionar={() => abrirTela('Consultas')}
          />

          <View style={styles.lista}>
            {PROXIMAS_CONSULTAS.map((consulta, index) => (
              <ConsultaItem
                key={consulta.id}
                consulta={consulta}
                ultimo={index === PROXIMAS_CONSULTAS.length - 1}
                aoPressionar={() => abrirTela('DetalheConsulta', { id: consulta.id })}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}