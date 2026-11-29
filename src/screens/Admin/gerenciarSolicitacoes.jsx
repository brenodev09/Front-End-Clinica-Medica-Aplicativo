import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  StatusBar,
  Animated,
  Linking,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  SlidersHorizontal,
  X,
  Clock,
  CheckCircle2,
  XCircle,
  CalendarClock,
  CalendarX2,
  CalendarDays,
  Stethoscope,
  Eye,
  Phone,
  Mail,
  Inbox,
  SearchX,
  Check,
  ClipboardCheck,
  AlertTriangle,
  PartyPopper,
  UserRound,
} from "lucide-react-native";

import styles, { cores } from "../../styles/Admin/gerenciarSolicitacoes";

/* ------------------------------------------------------------------ */
/* Dados mockados (substituir pela API futuramente)                    */
/* As datas são relativas ao dia atual para manter a demonstração      */
/* sempre coerente.                                                    */
/* ------------------------------------------------------------------ */
function dataNoDia(dias, hora, minuto = 0) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  d.setHours(hora, minuto, 0, 0);
  return d;
}

const RESPONSAVEL_ATUAL = "Você";

const SOLICITACOES_MOCK = [
  {
    id: "SOL-4108",
    tipo: "reagendamento",
    status: "pendente",
    paciente: "Mariana Alves",
    telefone: "(16) 99812-3345",
    email: "mariana.alves@email.com",
    medico: "Dra. Helena Carvalho",
    especialidade: "Cardiologia",
    dataConsulta: dataNoDia(4, 9, 30),
    novaData: dataNoDia(9, 14, 0),
    duracao: 30,
    enviadoEm: dataNoDia(0, 8, 40),
    analisadoEm: null,
    analisadoPor: null,
    motivo: "Tenho uma viagem de trabalho marcada para a semana da consulta e não consigo comparecer no horário original.",
    resposta: null,
    horarioIndisponivel: false,
    conflito: null,
  },
  {
    id: "SOL-4107",
    tipo: "cancelamento",
    status: "pendente",
    paciente: "Roberto Dias",
    telefone: "(16) 99744-1020",
    email: "roberto.dias@email.com",
    medico: "Dr. Rafael Menezes",
    especialidade: "Dermatologia",
    dataConsulta: dataNoDia(2, 11, 0),
    novaData: null,
    duracao: 30,
    enviadoEm: dataNoDia(-1, 17, 20),
    analisadoEm: null,
    analisadoPor: null,
    motivo: "Os sintomas desapareceram e prefiro não ocupar o horário de outro paciente.",
    resposta: null,
    horarioIndisponivel: false,
    conflito: null,
  },
  {
    id: "SOL-4106",
    tipo: "reagendamento",
    status: "pendente",
    paciente: "Luciana Prado",
    telefone: "(16) 99631-8872",
    email: "luciana.prado@email.com",
    medico: "Dra. Camila Torres",
    especialidade: "Ginecologia",
    dataConsulta: dataNoDia(3, 15, 0),
    novaData: dataNoDia(5, 10, 30),
    duracao: 45,
    enviadoEm: dataNoDia(-1, 14, 5),
    analisadoEm: null,
    analisadoPor: null,
    motivo: "Preciso acompanhar um familiar em um procedimento no dia da consulta.",
    resposta: null,
    horarioIndisponivel: true,
    conflito: "A Dra. Camila Torres já tem uma consulta marcada nesse horário, com outro paciente.",
  },
  {
    id: "SOL-4105",
    tipo: "reagendamento",
    status: "pendente",
    paciente: "Felipe Andrade",
    telefone: "(16) 99520-4417",
    email: "felipe.andrade@email.com",
    medico: "Dr. André Souza",
    especialidade: "Ortopedia",
    dataConsulta: dataNoDia(6, 8, 0),
    novaData: dataNoDia(8, 16, 0),
    duracao: 30,
    enviadoEm: dataNoDia(-2, 10, 15),
    analisadoEm: null,
    analisadoPor: null,
    motivo: "Prefiro um horário no fim da tarde por causa da minha rotina de trabalho.",
    resposta: null,
    horarioIndisponivel: false,
    conflito: null,
  },
  {
    id: "SOL-4104",
    tipo: "cancelamento",
    status: "pendente",
    paciente: "Teresa Moura",
    telefone: "(16) 99455-2290",
    email: "teresa.moura@email.com",
    medico: "Dr. Paulo Nogueira",
    especialidade: "Neurologia",
    dataConsulta: dataNoDia(1, 16, 0),
    novaData: null,
    duracao: 40,
    enviadoEm: dataNoDia(0, 7, 55),
    analisadoEm: null,
    analisadoPor: null,
    motivo: "Surgiu um compromisso inadiável e não poderei comparecer.",
    resposta: null,
    horarioIndisponivel: false,
    conflito: null,
  },
  {
    id: "SOL-4101",
    tipo: "reagendamento",
    status: "aprovada",
    paciente: "Gustavo Pires",
    telefone: "(16) 99388-7761",
    email: "gustavo.pires@email.com",
    medico: "Dra. Beatriz Lima",
    especialidade: "Pediatria",
    dataConsulta: dataNoDia(2, 10, 0),
    novaData: dataNoDia(4, 10, 0),
    duracao: 30,
    enviadoEm: dataNoDia(-4, 9, 30),
    analisadoEm: dataNoDia(-3, 11, 10),
    analisadoPor: "Carla Mendes",
    motivo: "Meu filho terá uma prova escolar no dia da consulta.",
    resposta: "Novo horário confirmado. Chegue com 15 minutos de antecedência.",
    horarioIndisponivel: false,
    conflito: null,
  },
  {
    id: "SOL-4100",
    tipo: "cancelamento",
    status: "aprovada",
    paciente: "Aline Fontes",
    telefone: "(16) 99277-3304",
    email: "aline.fontes@email.com",
    medico: "Dr. Lucas Ferraz",
    especialidade: "Oftalmologia",
    dataConsulta: dataNoDia(5, 13, 30),
    novaData: null,
    duracao: 30,
    enviadoEm: dataNoDia(-5, 15, 0),
    analisadoEm: dataNoDia(-5, 16, 25),
    analisadoPor: "Juliana Rocha",
    motivo: "Resolvi o problema com outro profissional da minha cidade.",
    resposta: null,
    horarioIndisponivel: false,
    conflito: null,
  },
  {
    id: "SOL-4099",
    tipo: "reagendamento",
    status: "recusada",
    paciente: "Carlos Eduardo Nunes",
    telefone: "(16) 99166-5518",
    email: "carlos.nunes@email.com",
    medico: "Dr. Rafael Menezes",
    especialidade: "Dermatologia",
    dataConsulta: dataNoDia(1, 9, 0),
    novaData: dataNoDia(1, 19, 30),
    duracao: 30,
    enviadoEm: dataNoDia(-2, 19, 10),
    analisadoEm: dataNoDia(-2, 20, 0),
    analisadoPor: "Carla Mendes",
    motivo: "Só consigo comparecer depois do expediente.",
    resposta: "O horário solicitado está fora do atendimento da clínica. Escolha um horário entre 8h e 18h.",
    horarioIndisponivel: false,
    conflito: null,
  },
  {
    id: "SOL-4097",
    tipo: "cancelamento",
    status: "recusada",
    paciente: "Patrícia Gomes",
    telefone: "(16) 99055-9043",
    email: "patricia.gomes@email.com",
    medico: "Dra. Helena Carvalho",
    especialidade: "Cardiologia",
    dataConsulta: dataNoDia(0, 17, 0),
    novaData: null,
    duracao: 30,
    enviadoEm: dataNoDia(0, 7, 30),
    analisadoEm: dataNoDia(0, 8, 5),
    analisadoPor: "Juliana Rocha",
    motivo: "Não estou me sentindo bem para sair de casa.",
    resposta: "Cancelamentos no mesmo dia precisam ser combinados por telefone com a clínica.",
    horarioIndisponivel: false,
    conflito: null,
  },
  {
    id: "SOL-4095",
    tipo: "reagendamento",
    status: "aprovada",
    paciente: "Sofia Ribeiro",
    telefone: "(16) 98833-1180",
    email: "sofia.ribeiro@email.com",
    medico: "Dra. Beatriz Lima",
    especialidade: "Pediatria",
    dataConsulta: dataNoDia(7, 14, 0),
    novaData: dataNoDia(10, 9, 0),
    duracao: 30,
    enviadoEm: dataNoDia(-8, 12, 45),
    analisadoEm: dataNoDia(-7, 9, 20),
    analisadoPor: "Carla Mendes",
    motivo: "Vamos viajar na data original.",
    resposta: null,
    horarioIndisponivel: false,
    conflito: null,
  },
];

/* ------------------------------------------------------------------ */
/* Configurações                                                       */
/* ------------------------------------------------------------------ */
const STATUS = {
  pendente: {
    label: "Pendente",
    plural: "Pendentes",
    cor: cores.ambar,
    fundo: cores.ambarSuave,
    texto: cores.ambarTexto,
    Icone: Clock,
  },
  aprovada: {
    label: "Aprovada",
    plural: "Aprovadas",
    cor: cores.verde,
    fundo: cores.verdeSuave,
    texto: cores.verdeTexto,
    Icone: CheckCircle2,
  },
  recusada: {
    label: "Recusada",
    plural: "Recusadas",
    cor: cores.vermelho,
    fundo: cores.vermelhoSuave,
    texto: cores.vermelhoTexto,
    Icone: XCircle,
  },
};

const TIPOS = {
  reagendamento: { label: "Reagendamento", Icone: CalendarClock },
  cancelamento: { label: "Cancelamento", Icone: CalendarX2 },
};

const TONS = {
  sucesso: { cor: cores.verde, fundo: cores.verdeSuave, texto: cores.verdeTexto },
  perigo: { cor: cores.vermelho, fundo: cores.vermelhoSuave, texto: cores.vermelhoTexto },
};

const FILTROS_STATUS = [
  { chave: "todas", label: "Todas" },
  { chave: "pendente", label: "Pendentes" },
  { chave: "aprovada", label: "Aprovadas" },
  { chave: "recusada", label: "Recusadas" },
];

const OPCOES_TIPO = [
  { valor: "todos", label: "Todos" },
  { valor: "reagendamento", label: "Reagendamento" },
  { valor: "cancelamento", label: "Cancelamento" },
];

const OPCOES_PERIODO = [
  { valor: "todos", label: "Todos" },
  { valor: "hoje", label: "Hoje" },
  { valor: "7dias", label: "Últimos 7 dias" },
  { valor: "30dias", label: "Últimos 30 dias" },
];

const OPCOES_ORDEM = [
  { valor: "recentes", label: "Mais recentes" },
  { valor: "antigas", label: "Mais antigas" },
  { valor: "proxima", label: "Consulta mais próxima" },
  { valor: "paciente", label: "Paciente (A–Z)" },
];

const FILTROS_PADRAO = {
  tipo: "todos",
  especialidade: "todas",
  medico: "todos",
  periodo: "todos",
  ordem: "recentes",
};

const STATUS_INICIAL = "pendente";

const ORDENADORES = {
  recentes: (a, b) => b.enviadoEm - a.enviadoEm,
  antigas: (a, b) => a.enviadoEm - b.enviadoEm,
  proxima: (a, b) => a.dataConsulta - b.dataConsulta,
  paciente: (a, b) => a.paciente.localeCompare(b.paciente, "pt-BR"),
};

/* ------------------------------------------------------------------ */
/* Funções auxiliares                                                  */
/* ------------------------------------------------------------------ */
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const MESES_EXTENSO = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];
const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const DIAS_EXTENSO = [
  "domingo", "segunda-feira", "terça-feira", "quarta-feira",
  "quinta-feira", "sexta-feira", "sábado",
];

const doisDigitos = (n) => String(n).padStart(2, "0");

function inicioDoDia(data) {
  const d = new Date(data);
  d.setHours(0, 0, 0, 0);
  return d;
}

function diferencaEmDias(data, agora) {
  return Math.round((inicioDoDia(data) - inicioDoDia(agora)) / 86400000);
}

function formatarHora(data) {
  return `${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`;
}

function formatarIntervalo(inicio, duracao) {
  const fim = new Date(inicio.getTime() + duracao * 60000);
  return `${formatarHora(inicio)} – ${formatarHora(fim)}`;
}

function formatarDiaCurto(data, agora) {
  const diff = diferencaEmDias(data, agora);
  const base = `${data.getDate()} ${MESES[data.getMonth()]}`;
  if (diff === 0) return `Hoje, ${base}`;
  if (diff === 1) return `Amanhã, ${base}`;
  if (diff === -1) return `Ontem, ${base}`;
  return `${DIAS[data.getDay()]}, ${base}`;
}

function formatarEnvio(data, agora) {
  const diff = diferencaEmDias(data, agora);
  if (diff === 0) return `Hoje às ${formatarHora(data)}`;
  if (diff === -1) return `Ontem às ${formatarHora(data)}`;
  return `${data.getDate()} ${MESES[data.getMonth()]} às ${formatarHora(data)}`;
}

function formatarDataCompleta(data) {
  return `${DIAS_EXTENSO[data.getDay()]}, ${data.getDate()} de ${MESES_EXTENSO[data.getMonth()]} de ${data.getFullYear()}`;
}

function formatarDataHora(data) {
  return `${data.getDate()} ${MESES[data.getMonth()]} ${data.getFullYear()} às ${formatarHora(data)}`;
}

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function iniciais(nome) {
  const partes = nome.trim().split(" ");
  const primeira = partes[0]?.[0] || "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return `${primeira}${ultima}`.toUpperCase();
}

// Texto do modal de confirmação conforme a ação e o tipo da solicitação
function montarConfirmacao(acao, s, agora) {
  const reagendamento = s.tipo === "reagendamento";
  const original = `${formatarDiaCurto(s.dataConsulta, agora)} às ${formatarHora(s.dataConsulta)}`;

  if (acao === "aprovar_bloqueado") {
    return {
      tom: "perigo",
      Icone: AlertTriangle,
      titulo: "Horário indisponível",
      descricao: s.conflito || "O horário solicitado já está ocupado na agenda do médico.",
      itens: [
        "A aprovação foi bloqueada para evitar conflito na agenda.",
        "Você pode recusar a solicitação e orientar o paciente a escolher outro horário.",
      ],
      rotuloConfirmar: "Recusar solicitação",
      rotuloVoltar: "Entendi",
    };
  }

  if (acao === "aprovar") {
    return reagendamento
      ? {
          tom: "sucesso",
          Icone: CheckCircle2,
          titulo: "Aprovar reagendamento?",
          descricao: "A consulta será remarcada para o horário solicitado pelo paciente.",
          itens: [
            `Nova data: ${formatarDiaCurto(s.novaData, agora)} às ${formatarHora(s.novaData)}.`,
            `O horário original (${original}) será liberado na agenda.`,
            "O paciente verá a aprovação no aplicativo.",
          ],
          rotuloConfirmar: "Aprovar",
          rotuloVoltar: "Voltar",
        }
      : {
          tom: "sucesso",
          Icone: CheckCircle2,
          titulo: "Aprovar cancelamento?",
          descricao: "A consulta será cancelada e não poderá ser retomada.",
          itens: [
            `A consulta de ${original} será cancelada.`,
            "O horário será liberado na agenda do médico.",
            "O paciente verá a aprovação no aplicativo.",
          ],
          rotuloConfirmar: "Aprovar",
          rotuloVoltar: "Voltar",
        };
  }

  return {
    tom: "perigo",
    Icone: XCircle,
    titulo: reagendamento ? "Recusar reagendamento?" : "Recusar cancelamento?",
    descricao: "A solicitação será encerrada e a consulta seguirá como está.",
    itens: [
      `A consulta continua marcada para ${original}.`,
      "A solicitação ficará registrada como recusada.",
      "O paciente verá a recusa e a mensagem que você informar.",
    ],
    rotuloConfirmar: "Recusar",
    rotuloVoltar: "Voltar",
  };
}

/* ------------------------------------------------------------------ */
/* Componentes reutilizáveis                                           */
/* ------------------------------------------------------------------ */
function Pressionavel({ style, children, ...props }) {
  return (
    <Pressable style={({ pressed }) => [style, pressed && styles.pressionado]} {...props}>
      {children}
    </Pressable>
  );
}

function SeloStatus({ status }) {
  const tema = STATUS[status];
  const Icone = tema.Icone;
  return (
    <View style={[styles.statusBadge, { backgroundColor: tema.fundo }]}>
      <Icone size={13} color={tema.texto} strokeWidth={2.5} />
      <Text style={[styles.statusBadgeTexto, { color: tema.texto }]}>{tema.label}</Text>
    </View>
  );
}

function EtiquetaTipo({ tipo }) {
  const Icone = TIPOS[tipo].Icone;
  return (
    <View style={styles.tipoTag}>
      <View style={styles.tipoTagIcone}>
        <Icone size={15} color={cores.primaria} strokeWidth={2.2} />
      </View>
      <Text style={styles.tipoTagTexto}>{TIPOS[tipo].label}</Text>
    </View>
  );
}

function CartaoResumo({ chave, quantidade, ativo, onPress }) {
  const tema = STATUS[chave];
  const Icone = tema.Icone;
  return (
    <Pressionavel
      style={[styles.resumoCard, ativo && { borderColor: tema.cor, backgroundColor: tema.fundo }]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${tema.plural}: ${quantidade}`}
    >
      <View style={[styles.resumoIcone, { backgroundColor: tema.fundo }]}>
        <Icone size={18} color={tema.texto} strokeWidth={2.3} />
      </View>
      <Text style={styles.resumoNumero}>{quantidade}</Text>
      <Text style={styles.resumoRotulo}>{tema.plural}</Text>
    </Pressionavel>
  );
}

function BlocoData({ rotulo, data, duracao, agora, destaque, indisponivel }) {
  const corIcone = indisponivel ? cores.vermelhoTexto : destaque ? cores.primaria : cores.textoSuave;
  return (
    <View
      style={[
        styles.blocoData,
        destaque && styles.blocoDataDestaque,
        indisponivel && styles.blocoDataIndisponivel,
      ]}
    >
      <Text
        style={[
          styles.blocoDataRotulo,
          destaque && styles.blocoDataRotuloDestaque,
          indisponivel && styles.blocoDataRotuloIndisponivel,
        ]}
      >
        {rotulo}
      </Text>
      <Text style={styles.blocoDataValor} numberOfLines={1}>
        {formatarDiaCurto(data, agora)}
      </Text>
      <View style={styles.blocoDataHoraLinha}>
        <Clock size={13} color={corIcone} />
        <Text style={styles.blocoDataHora} numberOfLines={1}>
          {formatarIntervalo(data, duracao)}
        </Text>
      </View>
    </View>
  );
}

function ComparacaoHorarios({ solicitacao, agora }) {
  const indisponivel = solicitacao.status === "pendente" && solicitacao.horarioIndisponivel;
  return (
    <View style={styles.comparacao}>
      <BlocoData
        rotulo="Original"
        data={solicitacao.dataConsulta}
        duracao={solicitacao.duracao}
        agora={agora}
      />
      <View style={[styles.seta, indisponivel && styles.setaIndisponivel]}>
        <ArrowRight
          size={15}
          color={indisponivel ? cores.vermelhoTexto : cores.primaria}
          strokeWidth={2.5}
        />
      </View>
      <BlocoData
        rotulo="Solicitado"
        data={solicitacao.novaData}
        duracao={solicitacao.duracao}
        agora={agora}
        destaque={!indisponivel}
        indisponivel={indisponivel}
      />
    </View>
  );
}

function ConsultaACancelar({ solicitacao, agora }) {
  return (
    <View style={styles.consultaLinha}>
      <View style={styles.consultaItem}>
        <CalendarDays size={17} color={cores.primaria} />
        <Text style={styles.consultaTexto} numberOfLines={1}>
          {formatarDiaCurto(solicitacao.dataConsulta, agora)}
        </Text>
      </View>
      <View style={styles.consultaItem}>
        <Clock size={17} color={cores.primaria} />
        <Text style={styles.consultaTexto} numberOfLines={1}>
          {formatarIntervalo(solicitacao.dataConsulta, solicitacao.duracao)}
        </Text>
      </View>
    </View>
  );
}

function AvisoIndisponivel({ texto }) {
  return (
    <View style={styles.alertaConflito}>
      <AlertTriangle size={16} color={cores.vermelhoTexto} strokeWidth={2.4} />
      <Text style={styles.alertaConflitoTexto}>{texto}</Text>
    </View>
  );
}

function CartaoSolicitacao({ solicitacao, agora, onAbrir }) {
  const pendente = solicitacao.status === "pendente";
  const conflito = pendente && solicitacao.horarioIndisponivel;

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <EtiquetaTipo tipo={solicitacao.tipo} />
        <SeloStatus status={solicitacao.status} />
      </View>
      <Text style={styles.identificador}>{solicitacao.id}</Text>

      <View style={styles.pacienteLinha}>
        <View style={styles.avatar}>
          <Text style={styles.avatarTexto}>{iniciais(solicitacao.paciente)}</Text>
        </View>
        <View style={styles.pacienteInfo}>
          <Text style={styles.pacienteNome} numberOfLines={1}>
            {solicitacao.paciente}
          </Text>
          <Text style={styles.pacienteEnvio} numberOfLines={1}>
            Enviada {formatarEnvio(solicitacao.enviadoEm, agora).replace(/^(\w)/, (m) => m.toLowerCase())}
          </Text>
        </View>
      </View>

      <View style={styles.painel}>
        <View style={styles.painelLinha}>
          <Stethoscope size={17} color={cores.primaria} />
          <View style={styles.painelTextos}>
            <Text style={styles.painelPrincipal} numberOfLines={1}>
              {solicitacao.medico}
            </Text>
            <Text style={styles.painelSecundario} numberOfLines={1}>
              {solicitacao.especialidade}
            </Text>
          </View>
        </View>

        <View style={styles.painelConteudo}>
          {solicitacao.tipo === "reagendamento" ? (
            <ComparacaoHorarios solicitacao={solicitacao} agora={agora} />
          ) : (
            <ConsultaACancelar solicitacao={solicitacao} agora={agora} />
          )}

          {conflito && <AvisoIndisponivel texto="Horário solicitado indisponível" />}
        </View>
      </View>

      <Pressionavel
        style={[styles.botaoCard, pendente ? styles.botaoCardPrimario : styles.botaoCardSuave]}
        onPress={() => onAbrir(solicitacao.id)}
        accessibilityRole="button"
        accessibilityLabel={`${pendente ? "Analisar solicitação" : "Ver detalhes da solicitação"} ${solicitacao.id}`}
      >
        {pendente ? (
          <ClipboardCheck size={18} color="#FFFFFF" strokeWidth={2.3} />
        ) : (
          <Eye size={18} color={cores.primaria} strokeWidth={2.3} />
        )}
        <Text style={pendente ? styles.botaoCardTextoPrimario : styles.botaoCardTextoSuave}>
          {pendente ? "Analisar solicitação" : "Ver detalhes"}
        </Text>
      </Pressionavel>
    </View>
  );
}

function EstadoVazio({ variante, onLimpar }) {
  const config = {
    emDia: {
      Icone: PartyPopper,
      titulo: "Tudo em dia!",
      texto: "Não há solicitações aguardando análise no momento. Novos pedidos dos pacientes aparecerão aqui.",
    },
    semResultados: {
      Icone: SearchX,
      titulo: "Nenhuma solicitação encontrada",
      texto: "Nenhuma solicitação corresponde à busca ou aos filtros selecionados. Tente outro paciente, médico ou período.",
    },
    vazio: {
      Icone: Inbox,
      titulo: "Nenhuma solicitação recebida",
      texto: "Quando um paciente pedir reagendamento ou cancelamento, a solicitação aparecerá aqui para análise.",
    },
  }[variante];
  const Icone = config.Icone;

  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <Icone size={36} color={cores.primaria} strokeWidth={1.8} />
      </View>
      <Text style={styles.vazioTitulo}>{config.titulo}</Text>
      <Text style={styles.vazioTexto}>{config.texto}</Text>
      {variante !== "vazio" && (
        <Pressionavel style={styles.vazioBotao} onPress={onLimpar}>
          <Text style={styles.vazioBotaoTexto}>
            {variante === "emDia" ? "Ver todas as solicitações" : "Limpar filtros"}
          </Text>
        </Pressionavel>
      )}
    </View>
  );
}

/* Aviso rápido que confirma o resultado de uma ação */
function Aviso({ aviso }) {
  const opacidade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacidade, { toValue: 1, duration: 180, useNativeDriver: true }).start();
  }, [opacidade]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.aviso,
        {
          opacity: opacidade,
          transform: [
            { translateY: opacidade.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) },
          ],
        },
      ]}
    >
      <Check size={16} color="#FFFFFF" strokeWidth={3} />
      <Text style={styles.avisoTexto}>{aviso.mensagem}</Text>
    </Animated.View>
  );
}

/* Bottom sheet genérico: usado nos filtros e nos detalhes */
function FolhaInferior({ visivel, titulo, onFechar, children, rodape }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal
      visible={visivel}
      transparent
      animationType="slide"
      onRequestClose={onFechar}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <Pressable style={styles.overlayToque} onPress={onFechar} accessibilityLabel="Fechar" />
        <View style={styles.folha}>
          <View style={styles.folhaAlca} />
          <View style={styles.folhaCabecalho}>
            <Text style={styles.folhaTitulo}>{titulo}</Text>
            <Pressionavel
              style={styles.folhaFechar}
              onPress={onFechar}
              accessibilityRole="button"
              accessibilityLabel="Fechar"
            >
              <X size={18} color={cores.textoSecundario} />
            </Pressionavel>
          </View>

          <ScrollView
            style={styles.folhaCorpo}
            contentContainerStyle={styles.folhaCorpoConteudo}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>

          {rodape ? (
            <View style={[styles.folhaRodape, { paddingBottom: Math.max(insets.bottom, 16) }]}>
              {rodape}
            </View>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

function LinhaInfo({ Icone, rotulo, valor, onPress }) {
  const conteudo = (
    <>
      <View style={styles.infoIcone}>
        <Icone size={17} color={cores.primaria} />
      </View>
      <View style={styles.infoTextos}>
        <Text style={styles.infoRotulo}>{rotulo}</Text>
        <Text style={[styles.infoValor, onPress && styles.infoValorLink]}>{valor}</Text>
      </View>
    </>
  );

  if (onPress) {
    return (
      <Pressionavel style={styles.infoLinha} onPress={onPress} accessibilityRole="link">
        {conteudo}
      </Pressionavel>
    );
  }
  return <View style={styles.infoLinha}>{conteudo}</View>;
}

function LinhaDoTempo({ solicitacao }) {
  const tema = STATUS[solicitacao.status];
  const analisada = solicitacao.status !== "pendente";

  const etapas = [
    {
      chave: "envio",
      titulo: "Solicitação enviada",
      detalhe: `${formatarDataHora(solicitacao.enviadoEm)}, por ${solicitacao.paciente}`,
      cor: cores.primaria,
      Icone: Check,
    },
    {
      chave: "analise",
      titulo: analisada ? `Solicitação ${tema.label.toLowerCase()}` : "Aguardando análise",
      detalhe: analisada
        ? `${formatarDataHora(solicitacao.analisadoEm)}, por ${solicitacao.analisadoPor}`
        : "Pendente de decisão da secretaria",
      cor: tema.cor,
      Icone: tema.Icone,
    },
  ];

  return (
    <View>
      {etapas.map((etapa, indice) => {
        const Icone = etapa.Icone;
        const ultima = indice === etapas.length - 1;
        return (
          <View key={etapa.chave} style={styles.etapa}>
            <View style={styles.etapaTrilho}>
              <View style={[styles.etapaPonto, { backgroundColor: etapa.cor }]}>
                <Icone size={14} color="#FFFFFF" strokeWidth={3} />
              </View>
              {!ultima && <View style={styles.etapaLinha} />}
            </View>
            <View style={[styles.etapaTexto, ultima && styles.etapaTextoUltima]}>
              <Text style={styles.etapaTitulo}>{etapa.titulo}</Text>
              <Text style={styles.etapaDetalhe}>{etapa.detalhe}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

function ModalDetalhes({ visivel, solicitacao, agora, onFechar, onAcao }) {
  if (!solicitacao) return null;
  const pendente = solicitacao.status === "pendente";
  const conflito = pendente && solicitacao.horarioIndisponivel;
  const tema = STATUS[solicitacao.status];
  const reagendamento = solicitacao.tipo === "reagendamento";

  const abrir = (url) => Linking.openURL(url).catch(() => {});

  const rodape = pendente ? (
    <>
      <Pressionavel
        style={[styles.botaoRodape, { backgroundColor: cores.vermelhoSuave }]}
        onPress={() => onAcao("recusar", solicitacao)}
        accessibilityRole="button"
      >
        <XCircle size={18} color={cores.vermelhoTexto} strokeWidth={2.3} />
        <Text style={[styles.botaoRodapeTexto, { color: cores.vermelhoTexto }]}>Recusar</Text>
      </Pressionavel>
      <Pressionavel
        style={[styles.botaoRodape, { backgroundColor: conflito ? cores.cinza : cores.verde }]}
        onPress={() => onAcao(conflito ? "aprovar_bloqueado" : "aprovar", solicitacao)}
        accessibilityRole="button"
      >
        <CheckCircle2 size={18} color="#FFFFFF" strokeWidth={2.3} />
        <Text style={[styles.botaoRodapeTexto, { color: "#FFFFFF" }]}>Aprovar</Text>
      </Pressionavel>
    </>
  ) : (
    <Pressionavel style={styles.botaoPrimario} onPress={onFechar}>
      <Text style={styles.botaoPrimarioTexto}>Fechar</Text>
    </Pressionavel>
  );

  return (
    <FolhaInferior
      visivel={visivel}
      titulo="Detalhes da solicitação"
      onFechar={onFechar}
      rodape={rodape}
    >
      <View style={styles.detalheTopo}>
        <EtiquetaTipo tipo={solicitacao.tipo} />
        <SeloStatus status={solicitacao.status} />
      </View>
      <Text style={styles.identificador}>{solicitacao.id}</Text>

      {conflito && (
        <View style={styles.conflitoCaixa}>
          <View style={styles.conflitoIcone}>
            <AlertTriangle size={18} color="#FFFFFF" strokeWidth={2.5} />
          </View>
          <View style={styles.conflitoConteudo}>
            <Text style={styles.conflitoTitulo}>Horário solicitado indisponível</Text>
            <Text style={styles.conflitoTexto}>{solicitacao.conflito}</Text>
          </View>
        </View>
      )}

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Paciente</Text>
        <View style={styles.caixa}>
          <View style={[styles.pacienteLinha, { marginTop: 0 }]}>
            <View style={styles.avatar}>
              <Text style={styles.avatarTexto}>{iniciais(solicitacao.paciente)}</Text>
            </View>
            <View style={styles.pacienteInfo}>
              <Text style={styles.pacienteNome}>{solicitacao.paciente}</Text>
            </View>
          </View>
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Phone}
            rotulo="Telefone"
            valor={solicitacao.telefone}
            onPress={() => abrir(`tel:${solicitacao.telefone.replace(/\D/g, "")}`)}
          />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Mail}
            rotulo="E-mail"
            valor={solicitacao.email}
            onPress={() => abrir(`mailto:${solicitacao.email}`)}
          />
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>{reagendamento ? "Consulta" : "Consulta a cancelar"}</Text>
        <View style={styles.caixa}>
          <LinhaInfo Icone={Stethoscope} rotulo="Médico" valor={solicitacao.medico} />
          <View style={styles.infoSeparador} />
          <LinhaInfo Icone={UserRound} rotulo="Especialidade" valor={solicitacao.especialidade} />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={CalendarDays}
            rotulo="Data"
            valor={formatarDataCompleta(solicitacao.dataConsulta)}
          />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Clock}
            rotulo="Horário"
            valor={`${formatarIntervalo(solicitacao.dataConsulta, solicitacao.duracao)} (${solicitacao.duracao} min)`}
          />
        </View>
      </View>

      {reagendamento && (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Comparação de horários</Text>
          <ComparacaoHorarios solicitacao={solicitacao} agora={agora} />
        </View>
      )}

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Motivo da solicitação</Text>
        <View style={styles.caixa}>
          <Text style={styles.caixaTexto}>{solicitacao.motivo}</Text>
        </View>
      </View>

      {!pendente && (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Análise</Text>
          <View style={[styles.analise, { backgroundColor: tema.fundo }]}>
            <LinhaInfo Icone={UserRound} rotulo="Analisada por" valor={solicitacao.analisadoPor} />
            <View style={styles.infoSeparador} />
            <LinhaInfo
              Icone={CalendarDays}
              rotulo="Data da análise"
              valor={formatarDataHora(solicitacao.analisadoEm)}
            />
            {solicitacao.resposta ? (
              <>
                <View style={styles.infoSeparador} />
                <Text style={styles.analiseRotulo}>Mensagem enviada ao paciente</Text>
                <Text style={styles.caixaTexto}>{solicitacao.resposta}</Text>
              </>
            ) : null}
          </View>
        </View>
      )}

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Histórico</Text>
        <LinhaDoTempo solicitacao={solicitacao} />
      </View>
    </FolhaInferior>
  );
}

/* Modal de confirmação reutilizável (aprovar e recusar) */
function ModalConfirmacao({
  visivel,
  Icone,
  tom = "sucesso",
  titulo,
  descricao,
  itens = [],
  rotuloConfirmar = "Confirmar",
  rotuloVoltar = "Voltar",
  children,
  onConfirmar,
  onFechar,
}) {
  const cor = TONS[tom];
  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      onRequestClose={onFechar}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        style={styles.confirmaOverlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable style={styles.overlayToque} onPress={onFechar} accessibilityLabel="Fechar" />
        <View style={styles.confirmaCard}>
          {Icone && (
            <View style={[styles.confirmaIcone, { backgroundColor: cor.fundo }]}>
              <Icone size={26} color={cor.cor} strokeWidth={2.2} />
            </View>
          )}
          <Text style={styles.confirmaTitulo}>{titulo}</Text>
          <Text style={styles.confirmaTexto}>{descricao}</Text>

          {itens.length > 0 && (
            <View style={styles.confirmaLista}>
              {itens.map((item) => (
                <View key={item} style={styles.confirmaItem}>
                  <View style={[styles.confirmaItemPonto, { backgroundColor: cor.cor }]} />
                  <Text style={styles.confirmaItemTexto}>{item}</Text>
                </View>
              ))}
            </View>
          )}

          {children}

          <View style={styles.confirmaBotoes}>
            <Pressionavel style={[styles.confirmaBotao, styles.confirmaBotaoVoltar]} onPress={onFechar}>
              <Text style={styles.botaoSecundarioTexto}>{rotuloVoltar}</Text>
            </Pressionavel>
            <Pressionavel
              style={[styles.confirmaBotao, { backgroundColor: cor.cor }]}
              onPress={onConfirmar}
            >
              <Text style={styles.botaoPrimarioTexto} numberOfLines={1}>
                {rotuloConfirmar}
              </Text>
            </Pressionavel>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function GrupoOpcoes({ titulo, opcoes, valor, onSelecionar }) {
  return (
    <View style={styles.grupo}>
      <Text style={styles.grupoTitulo}>{titulo}</Text>
      <View style={styles.opcoes}>
        {opcoes.map((opcao) => {
          const ativa = opcao.valor === valor;
          return (
            <Pressionavel
              key={opcao.valor}
              style={[styles.opcaoChip, ativa && styles.opcaoChipAtiva]}
              onPress={() => onSelecionar(opcao.valor)}
              accessibilityRole="radio"
              accessibilityState={{ selected: ativa }}
            >
              <Text style={[styles.opcaoChipTexto, ativa && styles.opcaoChipTextoAtivo]}>
                {opcao.label}
              </Text>
            </Pressionavel>
          );
        })}
      </View>
    </View>
  );
}

function ModalFiltros({ visivel, valores, especialidades, medicos, onFechar, onAplicar }) {
  const [rascunho, setRascunho] = useState(valores);

  // Sempre que o modal abre, parte dos filtros atualmente aplicados
  useEffect(() => {
    if (visivel) setRascunho(valores);
  }, [visivel, valores]);

  // Os médicos exibidos acompanham a especialidade escolhida
  const medicosVisiveis = medicos.filter(
    (m) => rascunho.especialidade === "todas" || m.especialidade === rascunho.especialidade
  );

  const escolherEspecialidade = (especialidade) =>
    setRascunho((atual) => {
      const medicoAindaValido = medicos.some(
        (m) =>
          m.nome === atual.medico && (especialidade === "todas" || m.especialidade === especialidade)
      );
      return { ...atual, especialidade, medico: medicoAindaValido ? atual.medico : "todos" };
    });

  return (
    <FolhaInferior
      visivel={visivel}
      titulo="Filtros avançados"
      onFechar={onFechar}
      rodape={
        <>
          <Pressionavel style={styles.botaoSecundario} onPress={() => setRascunho(FILTROS_PADRAO)}>
            <Text style={styles.botaoSecundarioTexto}>Limpar</Text>
          </Pressionavel>
          <Pressionavel style={styles.botaoPrimario} onPress={() => onAplicar(rascunho)}>
            <Text style={styles.botaoPrimarioTexto}>Aplicar filtros</Text>
          </Pressionavel>
        </>
      }
    >
      <GrupoOpcoes
        titulo="Tipo de solicitação"
        opcoes={OPCOES_TIPO}
        valor={rascunho.tipo}
        onSelecionar={(tipo) => setRascunho((atual) => ({ ...atual, tipo }))}
      />
      <GrupoOpcoes
        titulo="Especialidade"
        opcoes={[{ valor: "todas", label: "Todas" }, ...especialidades.map((e) => ({ valor: e, label: e }))]}
        valor={rascunho.especialidade}
        onSelecionar={escolherEspecialidade}
      />
      <GrupoOpcoes
        titulo="Médico"
        opcoes={[{ valor: "todos", label: "Todos" }, ...medicosVisiveis.map((m) => ({ valor: m.nome, label: m.nome }))]}
        valor={rascunho.medico}
        onSelecionar={(medico) => setRascunho((atual) => ({ ...atual, medico }))}
      />
      <GrupoOpcoes
        titulo="Período de envio"
        opcoes={OPCOES_PERIODO}
        valor={rascunho.periodo}
        onSelecionar={(periodo) => setRascunho((atual) => ({ ...atual, periodo }))}
      />
      <GrupoOpcoes
        titulo="Ordenar por"
        opcoes={OPCOES_ORDEM}
        valor={rascunho.ordem}
        onSelecionar={(ordem) => setRascunho((atual) => ({ ...atual, ordem }))}
      />
    </FolhaInferior>
  );
}

/* ------------------------------------------------------------------ */
/* Tela                                                                */
/* ------------------------------------------------------------------ */
export default function GerenciarSolicitacoes({
  navigation,
  solicitacoesIniciais = SOLICITACOES_MOCK,
}) {
  const [solicitacoes, setSolicitacoes] = useState(solicitacoesIniciais);
  const [busca, setBusca] = useState("");
  const [statusFiltro, setStatusFiltro] = useState(STATUS_INICIAL);
  const [filtros, setFiltros] = useState(FILTROS_PADRAO);
  const [filtrosAberto, setFiltrosAberto] = useState(false);
  // Guardamos só o id para o modal sempre exibir o status atualizado
  const [detalhe, setDetalhe] = useState({ visivel: false, id: null });
  const [confirmacao, setConfirmacao] = useState({
    visivel: false,
    acao: null,
    id: null,
    origem: "card",
  });
  const [mensagemRecusa, setMensagemRecusa] = useState("");
  const [aviso, setAviso] = useState(null);
  const temporizadorAviso = useRef(null);
  const agora = useMemo(() => new Date(), [solicitacoes]);

  useEffect(() => () => clearTimeout(temporizadorAviso.current), []);

  const especialidades = useMemo(
    () => [...new Set(solicitacoes.map((s) => s.especialidade))].sort((a, b) => a.localeCompare(b, "pt-BR")),
    [solicitacoes]
  );

  const medicos = useMemo(() => {
    const mapa = new Map();
    solicitacoes.forEach((s) => mapa.set(s.medico, { nome: s.medico, especialidade: s.especialidade }));
    return [...mapa.values()].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  }, [solicitacoes]);

  const contadores = useMemo(
    () => ({
      pendente: solicitacoes.filter((s) => s.status === "pendente").length,
      aprovada: solicitacoes.filter((s) => s.status === "aprovada").length,
      recusada: solicitacoes.filter((s) => s.status === "recusada").length,
    }),
    [solicitacoes]
  );

  const lista = useMemo(() => {
    const termo = normalizar(busca.trim());
    const hoje = inicioDoDia(agora);
    const limite7 = new Date(hoje);
    limite7.setDate(limite7.getDate() - 6);
    const limite30 = new Date(hoje);
    limite30.setDate(limite30.getDate() - 29);

    return solicitacoes
      .filter((s) => {
        if (statusFiltro !== "todas" && s.status !== statusFiltro) return false;
        if (filtros.tipo !== "todos" && s.tipo !== filtros.tipo) return false;
        if (filtros.especialidade !== "todas" && s.especialidade !== filtros.especialidade) return false;
        if (filtros.medico !== "todos" && s.medico !== filtros.medico) return false;

        if (filtros.periodo === "hoje" && s.enviadoEm < hoje) return false;
        if (filtros.periodo === "7dias" && s.enviadoEm < limite7) return false;
        if (filtros.periodo === "30dias" && s.enviadoEm < limite30) return false;

        if (termo && !normalizar(`${s.paciente} ${s.medico}`).includes(termo)) return false;
        return true;
      })
      .sort(ORDENADORES[filtros.ordem]);
  }, [solicitacoes, agora, busca, statusFiltro, filtros]);

  const filtrosAtivos = Object.keys(FILTROS_PADRAO).filter((k) => filtros[k] !== FILTROS_PADRAO[k]).length;

  const haFiltros =
    busca.trim() !== "" ||
    statusFiltro !== "todas" ||
    filtros.tipo !== "todos" ||
    filtros.especialidade !== "todas" ||
    filtros.medico !== "todos" ||
    filtros.periodo !== "todos";

  const apenasStatusPendente =
    statusFiltro === "pendente" &&
    busca.trim() === "" &&
    filtros.tipo === "todos" &&
    filtros.especialidade === "todas" &&
    filtros.medico === "todos" &&
    filtros.periodo === "todos";

  const limparTudo = () => {
    setBusca("");
    setStatusFiltro("todas");
    setFiltros(FILTROS_PADRAO);
  };

  const alternarStatus = (chave) => setStatusFiltro((atual) => (atual === chave ? "todas" : chave));

  const mostrarAviso = (mensagem) => {
    clearTimeout(temporizadorAviso.current);
    setAviso({ id: Date.now(), mensagem });
    temporizadorAviso.current = setTimeout(() => setAviso(null), 2600);
  };

  // Ações vindas do bottom sheet: fecha o sheet antes de abrir o modal de confirmação
  const iniciarAcao = (acao, solicitacao) => {
    setDetalhe((atual) => ({ ...atual, visivel: false }));
    setMensagemRecusa("");
    setTimeout(() => {
      setConfirmacao({ visivel: true, acao, id: solicitacao.id, origem: "sheet" });
    }, 350);
  };

  const fecharConfirmacao = () => {
    const { origem } = confirmacao;
    setConfirmacao((atual) => ({ ...atual, visivel: false }));
    // Quem veio do detalhe volta para ele ao desistir da ação
    if (origem === "sheet") {
      setTimeout(() => setDetalhe((atual) => ({ ...atual, visivel: true })), 350);
    }
  };

  const executarAcao = () => {
    const { acao, id } = confirmacao;

    // Horário indisponível: em vez de aprovar, oferece recusar a solicitação
    if (acao === "aprovar_bloqueado") {
      setConfirmacao((atual) => ({ ...atual, acao: "recusar" }));
      return;
    }

    setConfirmacao((atual) => ({ ...atual, visivel: false }));
    const aprovando = acao === "aprovar";

    setSolicitacoes((lista) =>
      lista.map((s) =>
        s.id === id
          ? {
              ...s,
              status: aprovando ? "aprovada" : "recusada",
              analisadoEm: new Date(),
              analisadoPor: RESPONSAVEL_ATUAL,
              resposta: aprovando ? null : mensagemRecusa.trim() || null,
            }
          : s
      )
    );
    mostrarAviso(aprovando ? "Solicitação aprovada" : "Solicitação recusada");
  };

  const voltar = () => {
    if (navigation?.canGoBack?.()) navigation.goBack();
  };

  const solicitacaoDetalhe = solicitacoes.find((s) => s.id === detalhe.id) || null;
  const solicitacaoConfirmacao = solicitacoes.find((s) => s.id === confirmacao.id) || null;
  const textoConfirmacao =
    solicitacaoConfirmacao && confirmacao.acao
      ? montarConfirmacao(confirmacao.acao, solicitacaoConfirmacao, agora)
      : null;

  const subtitulo =
    contadores.pendente === 0
      ? "Nenhuma solicitação aguardando análise"
      : `${contadores.pendente} ${contadores.pendente === 1 ? "solicitação aguardando" : "solicitações aguardando"} análise`;

  const varianteVazia =
    solicitacoes.length === 0 ? "vazio" : apenasStatusPendente ? "emDia" : "semResultados";

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />

      <View style={styles.limitador}>
        <View style={styles.cabecalho}>
          <Pressionavel
            style={styles.botaoVoltar}
            onPress={voltar}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <ArrowLeft size={20} color={cores.texto} strokeWidth={2.4} />
          </Pressionavel>
          <View style={styles.cabecalhoTextos}>
            <Text style={styles.titulo}>Gerenciar Solicitações</Text>
            <Text style={styles.subtitulo}>{subtitulo}</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollConteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.limitador}>
          {/* Resumo clicável */}
          <View style={styles.resumoLinha}>
            {["pendente", "aprovada", "recusada"].map((chave) => (
              <CartaoResumo
                key={chave}
                chave={chave}
                quantidade={contadores[chave]}
                ativo={statusFiltro === chave}
                onPress={() => alternarStatus(chave)}
              />
            ))}
          </View>

          {/* Busca + filtros avançados */}
          <View style={styles.buscaLinha}>
            <View style={styles.buscaCampo}>
              <Search size={19} color={cores.textoSuave} />
              <TextInput
                style={styles.buscaInput}
                value={busca}
                onChangeText={setBusca}
                placeholder="Buscar por paciente ou médico"
                placeholderTextColor={cores.textoSuave}
                returnKeyType="search"
                autoCorrect={false}
              />
              {busca.length > 0 && (
                <Pressionavel
                  style={styles.buscaLimpar}
                  onPress={() => setBusca("")}
                  accessibilityLabel="Limpar busca"
                >
                  <X size={14} color={cores.textoSecundario} />
                </Pressionavel>
              )}
            </View>

            <Pressionavel
              style={[styles.botaoFiltro, filtrosAtivos > 0 && styles.botaoFiltroAtivo]}
              onPress={() => setFiltrosAberto(true)}
              accessibilityRole="button"
              accessibilityLabel="Abrir filtros avançados"
            >
              <SlidersHorizontal
                size={20}
                color={filtrosAtivos > 0 ? cores.primaria : cores.textoSecundario}
              />
              {filtrosAtivos > 0 && (
                <View style={styles.botaoFiltroBadge}>
                  <Text style={styles.botaoFiltroBadgeTexto}>{filtrosAtivos}</Text>
                </View>
              )}
            </Pressionavel>
          </View>
        </View>

        {/* Filtros horizontais por status */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsConteudo}
          keyboardShouldPersistTaps="handled"
        >
          {FILTROS_STATUS.map((f) => {
            const ativo = statusFiltro === f.chave;
            return (
              <Pressionavel
                key={f.chave}
                style={[styles.chip, ativo && styles.chipAtivo]}
                onPress={() => setStatusFiltro(f.chave)}
                accessibilityRole="button"
                accessibilityState={{ selected: ativo }}
              >
                <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>{f.label}</Text>
              </Pressionavel>
            );
          })}
        </ScrollView>

        <View style={styles.limitador}>
          {lista.length > 0 && (
            <View style={styles.resultadosLinha}>
              <Text style={styles.resultadosTexto}>
                {lista.length} {lista.length === 1 ? "solicitação" : "solicitações"}
              </Text>
              {haFiltros && (
                <Pressionavel onPress={limparTudo}>
                  <Text style={styles.resultadosLimpar}>Limpar filtros</Text>
                </Pressionavel>
              )}
            </View>
          )}

          {lista.length > 0 ? (
            <View style={styles.lista}>
              {lista.map((solicitacao) => (
                <CartaoSolicitacao
                  key={solicitacao.id}
                  solicitacao={solicitacao}
                  agora={agora}
                  onAbrir={(id) => setDetalhe({ visivel: true, id })}
                />
              ))}
            </View>
          ) : (
            <EstadoVazio variante={varianteVazia} onLimpar={limparTudo} />
          )}
        </View>
      </ScrollView>

      {aviso && <Aviso key={aviso.id} aviso={aviso} />}

      <ModalFiltros
        visivel={filtrosAberto}
        valores={filtros}
        especialidades={especialidades}
        medicos={medicos}
        onFechar={() => setFiltrosAberto(false)}
        onAplicar={(novos) => {
          setFiltros(novos);
          setFiltrosAberto(false);
        }}
      />

      <ModalDetalhes
        visivel={detalhe.visivel}
        solicitacao={solicitacaoDetalhe}
        agora={agora}
        onFechar={() => setDetalhe((atual) => ({ ...atual, visivel: false }))}
        onAcao={iniciarAcao}
      />

      <ModalConfirmacao
        visivel={confirmacao.visivel}
        Icone={textoConfirmacao?.Icone}
        tom={textoConfirmacao?.tom}
        titulo={textoConfirmacao?.titulo}
        descricao={textoConfirmacao?.descricao}
        itens={textoConfirmacao?.itens}
        rotuloConfirmar={textoConfirmacao?.rotuloConfirmar}
        rotuloVoltar={textoConfirmacao?.rotuloVoltar}
        onConfirmar={executarAcao}
        onFechar={fecharConfirmacao}
      >
        {confirmacao.acao === "recusar" && (
          <View style={styles.recusaCampo}>
            <Text style={styles.recusaRotulo}>Mensagem para o paciente (opcional)</Text>
            <TextInput
              style={styles.recusaInput}
              value={mensagemRecusa}
              onChangeText={setMensagemRecusa}
              placeholder="Explique o motivo da recusa"
              placeholderTextColor={cores.textoSuave}
              multiline
              maxLength={240}
              textAlignVertical="top"
            />
          </View>
        )}
      </ModalConfirmacao>
    </SafeAreaView>
  );
}
