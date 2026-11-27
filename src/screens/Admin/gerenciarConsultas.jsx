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
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  X,
  Clock,
  CheckCircle2,
  CheckCheck,
  XCircle,
  UserX,
  CalendarDays,
  Stethoscope,
  Eye,
  Pencil,
  Phone,
  Mail,
  Inbox,
  SearchX,
  Check,
} from "lucide-react-native";

import styles, { cores } from "../../styles/Admin/gerenciarConsultas";

/* ------------------------------------------------------------------ */
/* Dados mockados (substituir pela API futuramente)                    */
/* As datas são relativas ao momento atual para que os estados         */
/* "futura", "em andamento" e "encerrada" apareçam na demonstração.    */
/* ------------------------------------------------------------------ */
function dataRelativa(minutos) {
  const d = new Date();
  d.setSeconds(0, 0);
  d.setMinutes(Math.round(d.getMinutes() / 5) * 5 + minutos);
  return d;
}

function dataNoDia(dias, hora, minuto = 0) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  d.setHours(hora, minuto, 0, 0);
  return d;
}

const CONSULTAS_MOCK = [
  {
    id: "AG-3101",
    paciente: "Mariana Alves",
    telefone: "(16) 99812-3345",
    email: "mariana.alves@email.com",
    medico: "Dra. Helena Carvalho",
    especialidade: "Cardiologia",
    inicio: dataRelativa(-150),
    duracao: 30,
    status: "concluida",
    motivo: "Retorno para avaliação dos exames de rotina.",
    criadoEm: dataNoDia(-12, 10, 15),
  },
  {
    id: "AG-3102",
    paciente: "Roberto Dias",
    telefone: "(16) 99744-1020",
    email: "roberto.dias@email.com",
    medico: "Dr. Rafael Menezes",
    especialidade: "Dermatologia",
    inicio: dataRelativa(-75),
    duracao: 30,
    status: "confirmada",
    motivo: "Manchas na pele que apareceram nas últimas semanas.",
    criadoEm: dataNoDia(-6, 16, 40),
  },
  {
    id: "AG-3103",
    paciente: "Luciana Prado",
    telefone: "(16) 99631-8872",
    email: "luciana.prado@email.com",
    medico: "Dra. Camila Torres",
    especialidade: "Ginecologia",
    inicio: dataRelativa(-15),
    duracao: 45,
    status: "confirmada",
    motivo: "Consulta anual de acompanhamento.",
    criadoEm: dataNoDia(-9, 9, 5),
  },
  {
    id: "AG-3104",
    paciente: "Felipe Andrade",
    telefone: "(16) 99520-4417",
    email: "felipe.andrade@email.com",
    medico: "Dr. André Souza",
    especialidade: "Ortopedia",
    inicio: dataRelativa(60),
    duracao: 30,
    status: "confirmada",
    motivo: "Dor persistente no joelho direito após atividade física.",
    criadoEm: dataNoDia(-4, 11, 30),
  },
  {
    id: "AG-3105",
    paciente: "Teresa Moura",
    telefone: "(16) 99455-2290",
    email: "teresa.moura@email.com",
    medico: "Dr. Paulo Nogueira",
    especialidade: "Neurologia",
    inicio: dataRelativa(120),
    duracao: 40,
    status: "pendente",
    motivo: "Dores de cabeça frequentes há mais de um mês.",
    criadoEm: dataNoDia(-1, 17, 20),
  },
  {
    id: "AG-3106",
    paciente: "Gustavo Pires",
    telefone: "(16) 99388-7761",
    email: "gustavo.pires@email.com",
    medico: "Dra. Beatriz Lima",
    especialidade: "Pediatria",
    inicio: dataRelativa(180),
    duracao: 30,
    status: "pendente",
    motivo: "Check-up infantil e atualização da carteira de vacinas.",
    criadoEm: dataNoDia(-2, 8, 45),
  },
  {
    id: "AG-3107",
    paciente: "Aline Fontes",
    telefone: "(16) 99277-3304",
    email: "aline.fontes@email.com",
    medico: "Dr. Lucas Ferraz",
    especialidade: "Oftalmologia",
    inicio: dataRelativa(90),
    duracao: 30,
    status: "cancelada",
    motivo: "Visão embaçada ao ler de perto.",
    criadoEm: dataNoDia(-7, 14, 10),
  },
  {
    id: "AG-3108",
    paciente: "Carlos Eduardo Nunes",
    telefone: "(16) 99166-5518",
    email: "carlos.nunes@email.com",
    medico: "Dr. Rafael Menezes",
    especialidade: "Dermatologia",
    inicio: dataRelativa(-210),
    duracao: 30,
    status: "falta",
    motivo: "Avaliação de alergia de pele.",
    criadoEm: dataNoDia(-10, 13, 25),
  },
  {
    id: "AG-3109",
    paciente: "Patrícia Gomes",
    telefone: "(16) 99055-9043",
    email: "patricia.gomes@email.com",
    medico: "Dra. Helena Carvalho",
    especialidade: "Cardiologia",
    inicio: dataNoDia(1, 9, 0),
    duracao: 30,
    status: "pendente",
    motivo: "Palpitações ocasionais durante o trabalho.",
    criadoEm: dataNoDia(-1, 15, 50),
  },
  {
    id: "AG-3110",
    paciente: "Marcos Vinícius",
    telefone: "(16) 98944-6627",
    email: "marcos.vinicius@email.com",
    medico: "Dr. André Souza",
    especialidade: "Ortopedia",
    inicio: dataNoDia(1, 10, 30),
    duracao: 30,
    status: "confirmada",
    motivo: "Retorno pós-cirúrgico do ombro esquerdo.",
    criadoEm: dataNoDia(-8, 10, 0),
  },
  {
    id: "AG-3111",
    paciente: "Sofia Ribeiro",
    telefone: "(16) 98833-1180",
    email: "sofia.ribeiro@email.com",
    medico: "Dra. Beatriz Lima",
    especialidade: "Pediatria",
    inicio: dataNoDia(1, 14, 0),
    duracao: 30,
    status: "pendente",
    motivo: "Febre recorrente e perda de apetite.",
    criadoEm: dataNoDia(0, 8, 30),
  },
  {
    id: "AG-3112",
    paciente: "João Pedro Santana",
    telefone: "(16) 98722-9951",
    email: "joao.santana@email.com",
    medico: "Dr. Paulo Nogueira",
    especialidade: "Neurologia",
    inicio: dataNoDia(3, 8, 30),
    duracao: 40,
    status: "confirmada",
    motivo: "Acompanhamento de enxaqueca crônica.",
    criadoEm: dataNoDia(-5, 12, 15),
  },
  {
    id: "AG-3113",
    paciente: "Débora Lacerda",
    telefone: "(16) 98611-4402",
    email: "debora.lacerda@email.com",
    medico: "Dra. Camila Torres",
    especialidade: "Ginecologia",
    inicio: dataNoDia(3, 16, 0),
    duracao: 45,
    status: "pendente",
    motivo: "Primeira consulta de pré-natal.",
    criadoEm: dataNoDia(0, 7, 55),
  },
  {
    id: "AG-3098",
    paciente: "Henrique Salles",
    telefone: "(16) 98500-7736",
    email: "henrique.salles@email.com",
    medico: "Dr. Lucas Ferraz",
    especialidade: "Oftalmologia",
    inicio: dataNoDia(-1, 15, 0),
    duracao: 30,
    status: "concluida",
    motivo: "Atualização do grau dos óculos.",
    criadoEm: dataNoDia(-14, 9, 40),
  },
  {
    id: "AG-3097",
    paciente: "Vera Lúcia Campos",
    telefone: "(16) 98499-2218",
    email: "vera.campos@email.com",
    medico: "Dr. Rafael Menezes",
    especialidade: "Dermatologia",
    inicio: dataNoDia(-1, 11, 0),
    duracao: 30,
    status: "cancelada",
    motivo: "Controle de dermatite.",
    criadoEm: dataNoDia(-11, 16, 5),
  },
];

/* ------------------------------------------------------------------ */
/* Configurações                                                       */
/* ------------------------------------------------------------------ */
const STATUS = {
  pendente: {
    label: "Pendente",
    cor: cores.ambar,
    fundo: cores.ambarSuave,
    texto: cores.ambarTexto,
    Icone: Clock,
  },
  confirmada: {
    label: "Confirmada",
    cor: cores.verde,
    fundo: cores.verdeSuave,
    texto: cores.verdeTexto,
    Icone: CheckCircle2,
  },
  concluida: {
    label: "Concluída",
    cor: cores.primaria,
    fundo: cores.primariaSuave,
    texto: cores.primariaEscura,
    Icone: CheckCheck,
  },
  cancelada: {
    label: "Cancelada",
    cor: cores.vermelho,
    fundo: cores.vermelhoSuave,
    texto: cores.vermelhoTexto,
    Icone: XCircle,
  },
  falta: {
    label: "Falta",
    cor: cores.cinza,
    fundo: cores.cinzaSuave,
    texto: cores.cinzaTexto,
    Icone: UserX,
  },
};

const FILTROS_STATUS = [
  { chave: "todas", label: "Todas" },
  { chave: "pendente", label: "Pendentes" },
  { chave: "confirmada", label: "Confirmadas" },
  { chave: "concluida", label: "Concluídas" },
  { chave: "cancelada", label: "Canceladas" },
  { chave: "falta", label: "Faltas" },
];

const OPCOES_PERIODO = [
  { valor: "todos", label: "Todos" },
  { valor: "hoje", label: "Hoje" },
  { valor: "amanha", label: "Amanhã" },
  { valor: "semana", label: "Próximos 7 dias" },
];

const OPCOES_ORDEM = [
  { valor: "horario", label: "Horário, mais cedo" },
  { valor: "horarioDesc", label: "Horário, mais tarde" },
  { valor: "paciente", label: "Paciente (A–Z)" },
];

const FILTROS_PADRAO = {
  especialidade: "todas",
  medico: "todos",
  periodo: "todos",
  ordem: "horario",
};

const ORDENADORES = {
  horario: (a, b) => a.inicio - b.inicio,
  horarioDesc: (a, b) => b.inicio - a.inicio,
  paciente: (a, b) => a.paciente.localeCompare(b.paciente, "pt-BR"),
};

// Ações possíveis. "tom" define as cores usadas no botão e no modal de confirmação.
const ACOES = {
  confirmar: {
    Icone: CheckCircle2,
    rotulo: "Confirmar",
    tom: "sucesso",
    novoStatus: "confirmada",
    aviso: "Consulta confirmada",
    modal: {
      titulo: "Confirmar consulta?",
      descricao: "A consulta ficará marcada como confirmada na agenda.",
      rotuloConfirmar: "Confirmar",
      rotuloVoltar: "Voltar",
    },
  },
  editar: {
    Icone: Pencil,
    rotulo: "Editar",
    tom: "neutro",
  },
  cancelar: {
    Icone: X,
    rotulo: "Cancelar",
    tom: "perigo",
    novoStatus: "cancelada",
    aviso: "Consulta cancelada",
    modal: {
      titulo: "Cancelar consulta?",
      descricao:
        "O horário será liberado na agenda do médico. Confirme apenas se o cancelamento foi solicitado ou autorizado.",
      rotuloConfirmar: "Cancelar consulta",
      rotuloVoltar: "Manter consulta",
    },
  },
  concluir: {
    Icone: CheckCheck,
    rotulo: "Concluir",
    tom: "primario",
    novoStatus: "concluida",
    aviso: "Consulta concluída",
    modal: {
      titulo: "Concluir consulta?",
      descricao: "Registre que o atendimento foi realizado.",
      rotuloConfirmar: "Concluir",
      rotuloVoltar: "Voltar",
    },
  },
  falta: {
    Icone: UserX,
    rotulo: "Marcar falta",
    tom: "neutro",
    novoStatus: "falta",
    aviso: "Falta registrada",
    modal: {
      titulo: "Registrar falta?",
      descricao: "Registre que o paciente não compareceu à consulta.",
      rotuloConfirmar: "Registrar falta",
      rotuloVoltar: "Voltar",
    },
  },
};

const TONS = {
  sucesso: { cor: cores.verde, fundo: cores.verdeSuave, texto: cores.verdeTexto },
  primario: { cor: cores.primaria, fundo: cores.primariaSuave, texto: cores.primariaEscura },
  perigo: { cor: cores.vermelho, fundo: cores.vermelhoSuave, texto: cores.vermelhoTexto },
  neutro: { cor: cores.cinza, fundo: cores.cinzaSuave, texto: cores.cinzaTexto },
};

const RESUMOS = [
  {
    chave: "hoje",
    rotulo: "Consultas hoje",
    Icone: CalendarDays,
    tema: STATUS.concluida,
    preset: { status: "todas", periodo: "hoje" },
    conta: (c, agora) => mesmoDia(c.inicio, agora),
  },
  {
    chave: "pendentes",
    rotulo: "Aguardando confirmação",
    Icone: Clock,
    tema: STATUS.pendente,
    preset: { status: "pendente", periodo: "todos" },
    conta: (c) => c.status === "pendente",
  },
  {
    chave: "confirmadas",
    rotulo: "Confirmadas hoje",
    Icone: CheckCircle2,
    tema: STATUS.confirmada,
    preset: { status: "confirmada", periodo: "hoje" },
    conta: (c, agora) => c.status === "confirmada" && mesmoDia(c.inicio, agora),
  },
  {
    chave: "realizadas",
    rotulo: "Realizadas hoje",
    Icone: CheckCheck,
    tema: STATUS.concluida,
    preset: { status: "concluida", periodo: "hoje" },
    conta: (c, agora) => c.status === "concluida" && mesmoDia(c.inicio, agora),
  },
];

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

function mesmoDia(a, b) {
  return inicioDoDia(a).getTime() === inicioDoDia(b).getTime();
}

function diferencaEmDias(data, agora) {
  return Math.round((inicioDoDia(data) - inicioDoDia(agora)) / 86400000);
}

function formatarHora(data) {
  return `${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`;
}

function formatarDiaCurto(data, agora) {
  const diff = diferencaEmDias(data, agora);
  const base = `${data.getDate()} ${MESES[data.getMonth()]}`;
  if (diff === 0) return `Hoje, ${base}`;
  if (diff === 1) return `Amanhã, ${base}`;
  if (diff === -1) return `Ontem, ${base}`;
  return `${DIAS[data.getDay()]}, ${base}`;
}

function formatarDataCompleta(data) {
  return `${data.getDate()} de ${MESES_EXTENSO[data.getMonth()]} de ${data.getFullYear()}`;
}

function formatarCriadoEm(data) {
  return `${data.getDate()} ${MESES[data.getMonth()]} ${data.getFullYear()} às ${formatarHora(data)}`;
}

function fimDaConsulta(consulta) {
  return new Date(consulta.inicio.getTime() + consulta.duracao * 60000);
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

function faseDaConsulta(consulta, agora) {
  if (agora < consulta.inicio) return "futura";
  if (agora < fimDaConsulta(consulta)) return "andamento";
  return "encerrada";
}

// Regras de negócio: quais ações a secretária vê em cada situação
function acoesDisponiveis(consulta, fase) {
  if (consulta.status === "pendente" && fase === "futura") {
    return ["confirmar", "editar", "cancelar"];
  }
  if (consulta.status === "confirmada") {
    if (fase === "futura") return ["cancelar"];
    if (fase === "encerrada") return ["concluir", "falta"];
  }
  return [];
}

// Pequeno aviso contextual que ajuda a priorizar o trabalho
function etiquetaDaFase(consulta, fase, agora) {
  const ativa = consulta.status === "pendente" || consulta.status === "confirmada";
  if (!ativa) return null;

  if (fase === "andamento" && consulta.status === "confirmada") {
    return { rotulo: "Em andamento", ...TONS.sucesso };
  }
  if (fase === "encerrada" && consulta.status === "confirmada") {
    return { rotulo: "Aguardando conclusão", fundo: cores.ambarSuave, texto: cores.ambarTexto };
  }
  if (fase !== "futura" && consulta.status === "pendente") {
    return { rotulo: "Sem confirmação", ...TONS.neutro };
  }
  if (fase === "futura") {
    const minutos = Math.round((consulta.inicio - agora) / 60000);
    if (minutos <= 60) return { rotulo: `Começa em ${minutos} min`, ...TONS.primario };
  }
  return null;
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

function EtiquetaFase({ etiqueta }) {
  if (!etiqueta) return null;
  return (
    <View style={[styles.faseTag, { backgroundColor: etiqueta.fundo }]}>
      <Text style={[styles.faseTagTexto, { color: etiqueta.texto }]}>{etiqueta.rotulo}</Text>
    </View>
  );
}

function CartaoResumo({ item, quantidade, ativo, onPress }) {
  const Icone = item.Icone;
  return (
    <Pressionavel
      style={[
        styles.resumoCard,
        ativo && { borderColor: item.tema.cor, backgroundColor: item.tema.fundo },
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${item.rotulo}: ${quantidade}`}
    >
      <View style={[styles.resumoIcone, { backgroundColor: item.tema.fundo }]}>
        <Icone size={19} color={item.tema.texto} strokeWidth={2.3} />
      </View>
      <Text style={styles.resumoNumero}>{quantidade}</Text>
      <Text style={styles.resumoRotulo} numberOfLines={1}>
        {item.rotulo}
      </Text>
    </Pressionavel>
  );
}

function BotaoAcao({ chave, compacto, onPress }) {
  const acao = ACOES[chave];
  const tom = TONS[acao.tom];
  const Icone = acao.Icone;

  // "confirmar" e "concluir" são ações principais (preenchidas);
  // as demais usam contorno suave para não competir visualmente.
  const principal = chave === "confirmar" || chave === "concluir";
  const corTexto = principal ? "#FFFFFF" : tom.texto;

  return (
    <Pressionavel
      style={[
        styles.botaoAcao,
        compacto ? styles.botaoAcaoQuadrado : styles.botaoAcaoFlex,
        principal
          ? { backgroundColor: tom.cor, borderColor: tom.cor }
          : { backgroundColor: tom.fundo, borderColor: tom.fundo },
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={acao.rotulo}
    >
      <Icone size={17} color={corTexto} strokeWidth={2.4} />
      {!compacto && (
        <Text style={[styles.botaoAcaoTexto, { color: corTexto }]} numberOfLines={1}>
          {acao.rotulo}
        </Text>
      )}
    </Pressionavel>
  );
}

function CartaoConsulta({ consulta, agora, onDetalhes, onAcao }) {
  const fase = faseDaConsulta(consulta, agora);
  const acoes = acoesDisponiveis(consulta, fase);
  const etiqueta = etiquetaDaFase(consulta, fase, agora);
  const semAcoes = acoes.length === 0;
  // Com três ações, "Editar" e "Cancelar" viram botões só de ícone para caber na linha
  const compactar = acoes.length > 2;

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <Text style={styles.identificador}>{consulta.id}</Text>
        <SeloStatus status={consulta.status} />
      </View>

      <View style={styles.pacienteLinha}>
        <View style={styles.avatar}>
          <Text style={styles.avatarTexto}>{iniciais(consulta.paciente)}</Text>
        </View>
        <View style={styles.pacienteInfo}>
          <Text style={styles.pacienteNome} numberOfLines={1}>
            {consulta.paciente}
          </Text>
          <Text style={styles.pacienteMotivo} numberOfLines={1}>
            {consulta.motivo}
          </Text>
        </View>
      </View>

      <View style={styles.painel}>
        <View style={styles.painelLinha}>
          <Stethoscope size={17} color={cores.primaria} />
          <View style={styles.painelTextos}>
            <Text style={styles.painelPrincipal} numberOfLines={1}>
              {consulta.medico}
            </Text>
            <Text style={styles.painelSecundario} numberOfLines={1}>
              {consulta.especialidade}
            </Text>
          </View>
        </View>

        <View style={styles.painelSeparador} />

        <View style={styles.painelDuplo}>
          <View style={styles.painelItem}>
            <CalendarDays size={16} color={cores.textoSuave} />
            <Text style={styles.painelItemTexto} numberOfLines={1}>
              {formatarDiaCurto(consulta.inicio, agora)}
            </Text>
          </View>
          <View style={styles.painelItem}>
            <Clock size={16} color={cores.textoSuave} />
            <Text style={styles.painelItemTexto} numberOfLines={1}>
              {formatarHora(consulta.inicio)} – {formatarHora(fimDaConsulta(consulta))}
            </Text>
          </View>
        </View>

        {etiqueta && <EtiquetaFase etiqueta={etiqueta} />}
      </View>

      <View style={styles.acoes}>
        <Pressionavel
          style={[
            styles.botaoAcao,
            styles.botaoDetalhes,
            semAcoes ? styles.botaoAcaoFlex : styles.botaoAcaoQuadrado,
          ]}
          onPress={() => onDetalhes(consulta.id)}
          accessibilityRole="button"
          accessibilityLabel={`Ver detalhes da consulta ${consulta.id}`}
        >
          <Eye size={17} color={cores.primaria} strokeWidth={2.4} />
          {semAcoes && <Text style={styles.botaoDetalhesTexto}>Ver detalhes</Text>}
        </Pressionavel>

        {acoes.map((chave) => (
          <BotaoAcao
            key={chave}
            chave={chave}
            compacto={compactar && chave !== "confirmar"}
            onPress={() => onAcao(chave, consulta)}
          />
        ))}
      </View>
    </View>
  );
}

function EstadoVazio({ semResultados, onLimpar }) {
  const Icone = semResultados ? SearchX : Inbox;
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <Icone size={36} color={cores.primaria} strokeWidth={1.8} />
      </View>
      <Text style={styles.vazioTitulo}>
        {semResultados ? "Nenhuma consulta encontrada" : "Nenhuma consulta agendada"}
      </Text>
      <Text style={styles.vazioTexto}>
        {semResultados
          ? "Nenhuma consulta corresponde à busca ou aos filtros selecionados. Tente outro paciente, médico ou período."
          : "Quando houver agendamentos na clínica, eles aparecerão aqui para você confirmar e acompanhar."}
      </Text>
      {semResultados && (
        <Pressionavel style={styles.vazioBotao} onPress={onLimpar}>
          <Text style={styles.vazioBotaoTexto}>Limpar filtros</Text>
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
            {
              translateY: opacidade.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }),
            },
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

function ModalDetalhes({ visivel, consulta, agora, onFechar }) {
  if (!consulta) return null;
  const fase = faseDaConsulta(consulta, agora);
  const etiqueta = etiquetaDaFase(consulta, fase, agora);
  const duracao = `${consulta.duracao} min`;

  const abrir = (url) => Linking.openURL(url).catch(() => {});

  return (
    <FolhaInferior
      visivel={visivel}
      titulo="Detalhes da consulta"
      onFechar={onFechar}
      rodape={
        <Pressionavel style={styles.botaoPrimario} onPress={onFechar}>
          <Text style={styles.botaoPrimarioTexto}>Fechar</Text>
        </Pressionavel>
      }
    >
      <View style={styles.detalheTopo}>
        <Text style={styles.identificador}>{consulta.id}</Text>
        <SeloStatus status={consulta.status} />
      </View>
      {etiqueta && (
        <View style={styles.detalheEtiqueta}>
          <EtiquetaFase etiqueta={etiqueta} />
        </View>
      )}

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Paciente</Text>
        <View style={styles.caixa}>
          <View style={styles.pacienteLinha}>
            <View style={styles.avatar}>
              <Text style={styles.avatarTexto}>{iniciais(consulta.paciente)}</Text>
            </View>
            <View style={styles.pacienteInfo}>
              <Text style={styles.pacienteNome}>{consulta.paciente}</Text>
            </View>
          </View>
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Phone}
            rotulo="Telefone"
            valor={consulta.telefone}
            onPress={() => abrir(`tel:${consulta.telefone.replace(/\D/g, "")}`)}
          />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Mail}
            rotulo="E-mail"
            valor={consulta.email}
            onPress={() => abrir(`mailto:${consulta.email}`)}
          />
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Consulta</Text>
        <View style={styles.caixa}>
          <LinhaInfo Icone={Stethoscope} rotulo="Médico" valor={consulta.medico} />
          <View style={styles.infoSeparador} />
          <LinhaInfo Icone={CheckCheck} rotulo="Especialidade" valor={consulta.especialidade} />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={CalendarDays}
            rotulo="Data"
            valor={`${DIAS_EXTENSO[consulta.inicio.getDay()]}, ${formatarDataCompleta(consulta.inicio)}`}
          />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Clock}
            rotulo="Horário"
            valor={`${formatarHora(consulta.inicio)} às ${formatarHora(fimDaConsulta(consulta))} (${duracao})`}
          />
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Motivo da consulta</Text>
        <View style={styles.caixa}>
          <Text style={styles.caixaTexto}>{consulta.motivo}</Text>
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Agendamento</Text>
        <View style={styles.caixa}>
          <LinhaInfo Icone={CalendarDays} rotulo="Criado em" valor={formatarCriadoEm(consulta.criadoEm)} />
        </View>
      </View>
    </FolhaInferior>
  );
}

/* Modal de confirmação reutilizável (confirmar, cancelar, concluir e falta) */
function ModalConfirmacao({
  visivel,
  Icone,
  tom = "primario",
  titulo,
  descricao,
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
      <View style={styles.confirmaOverlay}>
        <Pressable style={styles.overlayToque} onPress={onFechar} accessibilityLabel="Fechar" />
        <View style={styles.confirmaCard}>
          {Icone && (
            <View style={[styles.confirmaIcone, { backgroundColor: cor.fundo }]}>
              <Icone size={26} color={cor.cor} strokeWidth={2.2} />
            </View>
          )}
          <Text style={styles.confirmaTitulo}>{titulo}</Text>
          <Text style={styles.confirmaTexto}>{descricao}</Text>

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
      </View>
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
      return {
        ...atual,
        especialidade,
        medico: medicoAindaValido ? atual.medico : "todos",
      };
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
        titulo="Período"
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
export default function GerenciarConsultas({ navigation, consultasIniciais = CONSULTAS_MOCK }) {
  const [consultas, setConsultas] = useState(consultasIniciais);
  const [agora, setAgora] = useState(new Date());
  const [busca, setBusca] = useState("");
  const [statusFiltro, setStatusFiltro] = useState("todas");
  const [filtros, setFiltros] = useState(FILTROS_PADRAO);
  const [filtrosAberto, setFiltrosAberto] = useState(false);
  // Guardamos só o id para o modal sempre exibir o status atualizado
  const [detalhe, setDetalhe] = useState({ visivel: false, id: null });
  const [confirmacao, setConfirmacao] = useState({ visivel: false, acao: null, consulta: null });
  const [aviso, setAviso] = useState(null);
  const temporizadorAviso = useRef(null);

  // Atualiza o "agora" para que as ações mudem sozinhas quando a consulta começa ou termina
  useEffect(() => {
    const intervalo = setInterval(() => setAgora(new Date()), 30000);
    return () => clearInterval(intervalo);
  }, []);

  useEffect(() => () => clearTimeout(temporizadorAviso.current), []);

  const especialidades = useMemo(
    () => [...new Set(consultas.map((c) => c.especialidade))].sort((a, b) => a.localeCompare(b, "pt-BR")),
    [consultas]
  );

  const medicos = useMemo(() => {
    const mapa = new Map();
    consultas.forEach((c) => mapa.set(c.medico, { nome: c.medico, especialidade: c.especialidade }));
    return [...mapa.values()].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  }, [consultas]);

  const contadores = useMemo(() => {
    const resultado = {};
    RESUMOS.forEach((r) => {
      resultado[r.chave] = consultas.filter((c) => r.conta(c, agora)).length;
    });
    return resultado;
  }, [consultas, agora]);

  const lista = useMemo(() => {
    const termo = normalizar(busca.trim());
    const hoje = inicioDoDia(agora);
    const daqui7 = new Date(hoje);
    daqui7.setDate(daqui7.getDate() + 7);

    return consultas
      .filter((c) => {
        if (statusFiltro !== "todas" && c.status !== statusFiltro) return false;
        if (filtros.especialidade !== "todas" && c.especialidade !== filtros.especialidade) return false;
        if (filtros.medico !== "todos" && c.medico !== filtros.medico) return false;

        if (filtros.periodo === "hoje" && !mesmoDia(c.inicio, agora)) return false;
        if (filtros.periodo === "amanha" && diferencaEmDias(c.inicio, agora) !== 1) return false;
        if (filtros.periodo === "semana" && (c.inicio < hoje || c.inicio >= daqui7)) return false;

        if (termo && !normalizar(`${c.paciente} ${c.medico}`).includes(termo)) return false;
        return true;
      })
      .sort(ORDENADORES[filtros.ordem]);
  }, [consultas, agora, busca, statusFiltro, filtros]);

  const filtrosAtivos =
    (filtros.especialidade !== "todas" ? 1 : 0) +
    (filtros.medico !== "todos" ? 1 : 0) +
    (filtros.periodo !== "todos" ? 1 : 0) +
    (filtros.ordem !== FILTROS_PADRAO.ordem ? 1 : 0);

  const haFiltros =
    busca.trim() !== "" ||
    statusFiltro !== "todas" ||
    filtros.especialidade !== "todas" ||
    filtros.medico !== "todos" ||
    filtros.periodo !== "todos";

  const limparTudo = () => {
    setBusca("");
    setStatusFiltro("todas");
    setFiltros(FILTROS_PADRAO);
  };

  const resumoAtivo = (preset) => statusFiltro === preset.status && filtros.periodo === preset.periodo;

  const alternarResumo = (preset) => {
    if (resumoAtivo(preset)) {
      setStatusFiltro("todas");
      setFiltros((atual) => ({ ...atual, periodo: "todos" }));
    } else {
      setStatusFiltro(preset.status);
      setFiltros((atual) => ({ ...atual, periodo: preset.periodo }));
    }
  };

  const mostrarAviso = (mensagem) => {
    clearTimeout(temporizadorAviso.current);
    setAviso({ id: Date.now(), mensagem });
    temporizadorAviso.current = setTimeout(() => setAviso(null), 2600);
  };

  const iniciarAcao = (acao, consulta) => {
    if (acao === "editar") {
      // Simulação: aqui abriria o formulário de edição do agendamento
      mostrarAviso(`Edição de ${consulta.id} (simulada)`);
      return;
    }
    setConfirmacao({ visivel: true, acao, consulta });
  };

  const executarAcao = () => {
    const { acao, consulta } = confirmacao;
    setConfirmacao((atual) => ({ ...atual, visivel: false }));
    if (!acao || !consulta) return;

    const atual = consultas.find((c) => c.id === consulta.id);
    const agoraReal = new Date();
    const permitida = atual && acoesDisponiveis(atual, faseDaConsulta(atual, agoraReal)).includes(acao);

    if (!permitida) {
      setAgora(agoraReal);
      mostrarAviso("Esta ação não está mais disponível");
      return;
    }

    setConsultas((lista) =>
      lista.map((c) => (c.id === consulta.id ? { ...c, status: ACOES[acao].novoStatus } : c))
    );
    mostrarAviso(ACOES[acao].aviso);
  };

  const voltar = () => {
    if (navigation?.canGoBack?.()) navigation.goBack();
  };

  const consultaDetalhe = consultas.find((c) => c.id === detalhe.id) || null;
  const acaoConfirmacao = confirmacao.acao ? ACOES[confirmacao.acao] : null;
  const subtituloData = `Agenda de ${DIAS_EXTENSO[agora.getDay()]}, ${agora.getDate()} de ${MESES_EXTENSO[agora.getMonth()]}`;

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
            <Text style={styles.titulo}>Gerenciar Consultas</Text>
            <Text style={styles.subtitulo}>{subtituloData}</Text>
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
          {/* Resumo 2×2 clicável */}
          <View style={styles.resumoGrade}>
            {RESUMOS.map((r) => (
              <CartaoResumo
                key={r.chave}
                item={r}
                quantidade={contadores[r.chave]}
                ativo={resumoAtivo(r.preset)}
                onPress={() => alternarResumo(r.preset)}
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
                {lista.length} {lista.length === 1 ? "consulta" : "consultas"}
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
              {lista.map((consulta) => (
                <CartaoConsulta
                  key={consulta.id}
                  consulta={consulta}
                  agora={agora}
                  onDetalhes={(id) => setDetalhe({ visivel: true, id })}
                  onAcao={iniciarAcao}
                />
              ))}
            </View>
          ) : (
            <EstadoVazio semResultados={consultas.length > 0} onLimpar={limparTudo} />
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
        consulta={consultaDetalhe}
        agora={agora}
        onFechar={() => setDetalhe((atual) => ({ ...atual, visivel: false }))}
      />

      <ModalConfirmacao
        visivel={confirmacao.visivel}
        Icone={acaoConfirmacao?.Icone}
        tom={acaoConfirmacao?.tom}
        titulo={acaoConfirmacao?.modal?.titulo}
        descricao={acaoConfirmacao?.modal?.descricao}
        rotuloConfirmar={acaoConfirmacao?.modal?.rotuloConfirmar}
        rotuloVoltar={acaoConfirmacao?.modal?.rotuloVoltar}
        onConfirmar={executarAcao}
        onFechar={() => setConfirmacao((atual) => ({ ...atual, visivel: false }))}
      >
        {confirmacao.consulta && (
          <View style={styles.confirmaResumo}>
            <Text style={styles.confirmaResumoNome}>{confirmacao.consulta.paciente}</Text>
            <Text style={styles.confirmaResumoLinha}>
              {confirmacao.consulta.medico}, {confirmacao.consulta.especialidade}
            </Text>
            <Text style={styles.confirmaResumoLinha}>
              {formatarDiaCurto(confirmacao.consulta.inicio, agora)} às{" "}
              {formatarHora(confirmacao.consulta.inicio)}
            </Text>
          </View>
        )}
      </ModalConfirmacao>
    </SafeAreaView>
  );
}
