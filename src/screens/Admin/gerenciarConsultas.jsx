import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  StatusBar,
  Animated,
  ActivityIndicator,
  RefreshControl,
  Platform,
  Linking,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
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
  Phone,
  Mail,
  Inbox,
  SearchX,
  Check,
} from "lucide-react-native";

import { useAuth } from "../../context/authContext";
import AvatarMedicoPaciente from "../../components/AvatarMedicoPaciente";
import { api } from "../../services/api";
import styles, { cores } from "../../styles/Admin/gerenciarConsultas";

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
  agendado: {
    label: "Confirmada",
    cor: cores.verde,
    fundo: cores.verdeSuave,
    texto: cores.verdeTexto,
    Icone: CheckCircle2,
  },
  concluido: {
    label: "Concluída",
    cor: "#6B7D73",
    fundo: "#E8ECE8",
    texto: "#4F6158",
    Icone: CheckCheck,
  },
  cancelado: {
    label: "Cancelada",
    cor: cores.vermelho,
    fundo: cores.vermelhoSuave,
    texto: cores.vermelhoTexto,
    Icone: XCircle,
  },
  faltou: {
    label: "Falta",
    cor: cores.cinza,
    fundo: cores.cinzaSuave,
    texto: cores.cinzaTexto,
    Icone: UserX,
  },
};

const STATUS_DESCONHECIDO = {
  label: "Status indisponível",
  fundo: cores.cinzaSuave,
  texto: cores.cinzaTexto,
  Icone: Clock,
};

const FILTROS_STATUS = [
  { chave: "todas", label: "Todas" },
  { chave: "pendente", label: "Pendentes" },
  { chave: "agendado", label: "Confirmadas" },
  { chave: "concluido", label: "Concluídas" },
  { chave: "cancelado", label: "Canceladas" },
  { chave: "faltou", label: "Faltas" },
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

const ACOES = {
  confirmar: { Icone: CheckCircle2, rotulo: "Confirmar", tom: "sucesso" },
  cancelar: { Icone: X, rotulo: "Cancelar", tom: "perigo" },
  concluir: { Icone: CheckCheck, rotulo: "Concluir", tom: "primario" },
  falta: { Icone: UserX, rotulo: "Marcar falta", tom: "neutro" },
};
const TONS = {
  sucesso: { cor: cores.verde, fundo: cores.verdeSuave, texto: cores.verdeTexto },
  primario: { cor: cores.primaria, fundo: cores.primariaSuave, texto: cores.primariaEscura },
  perigo: { cor: cores.vermelho, fundo: cores.vermelhoSuave, texto: cores.vermelhoTexto },
  neutro: { cor: cores.cinza, fundo: cores.cinzaSuave, texto: cores.cinzaTexto },
};

const CONFIRMACOES = {
  confirmar: {
    podeExecutar: podeConfirmarConsulta,
    titulo: "Confirmar consulta?",
    descricao: "A consulta ficará marcada como confirmada na agenda.",
    rotulo: "Confirmar",
    voltar: "Voltar",
    andamento: "Confirmando consulta",
    indisponivel: "Esta consulta já não pode ser confirmada.",
    erro: "Não foi possível confirmar a consulta. Tente novamente.",
    sucesso: "Consulta confirmada",
    status: "agendado",
  },
  cancelar: {
    podeExecutar: podeCancelarConsulta,
    titulo: "Cancelar consulta?",
    descricao: "O horário será liberado na agenda do médico após o cancelamento.",
    rotulo: "Cancelar consulta",
    voltar: "Manter consulta",
    andamento: "Cancelando consulta",
    indisponivel: "Esta consulta já não pode ser cancelada.",
    erro: "Não foi possível cancelar a consulta. Tente novamente.",
    sucesso: "Consulta cancelada",
    status: "cancelado",
  },
  concluir: {
    podeExecutar: podeRegistrarDesfecho,
    titulo: "Concluir consulta?",
    descricao: "Registre que o atendimento foi realizado.",
    rotulo: "Concluir",
    voltar: "Voltar",
    andamento: "Concluindo consulta",
    indisponivel: "Esta consulta não está disponível para conclusão.",
    erro: "Não foi possível concluir a consulta. Tente novamente.",
    sucesso: "Consulta concluída",
    status: "concluido",
  },
  falta: {
    podeExecutar: podeRegistrarDesfecho,
    titulo: "Registrar falta?",
    descricao: "Registre que o paciente não compareceu à consulta.",
    rotulo: "Registrar falta",
    voltar: "Voltar",
    andamento: "Registrando falta",
    indisponivel: "Esta consulta não está disponível para registro de falta.",
    erro: "Não foi possível registrar a falta. Tente novamente.",
    sucesso: "Falta registrada",
    status: "faltou",
  },
};

const RESUMOS = [
  {
    chave: "hoje",
    rotulo: "Consultas hoje",
    Icone: CalendarDays,
    tema: STATUS.concluido,
    preset: { status: "todas", periodo: "hoje" },
    conta: (c, agora, hoje) => c.status !== "cancelado" && c.dia === hoje,
  },
  {
    chave: "pendentes",
    rotulo: "Aguardando confirmação",
    Icone: Clock,
    tema: STATUS.pendente,
    preset: { status: "pendente", periodo: "todos" },
    conta: podeConfirmarConsulta,
  },
  {
    chave: "confirmadas",
    rotulo: "Confirmadas hoje",
    Icone: CheckCircle2,
    tema: STATUS.agendado,
    preset: { status: "agendado", periodo: "hoje" },
    conta: (c, agora, hoje) => c.status === "agendado" && c.dia === hoje,
  },
  {
    chave: "realizadas",
    rotulo: "Realizadas hoje",
    Icone: CheckCheck,
    tema: STATUS.concluido,
    preset: { status: "concluido", periodo: "hoje" },
    conta: (c, agora, hoje) => c.status === "concluido" && c.dia === hoje,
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

const formatoClinica = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

// Representa o calendário da clínica em UTC para fazer cálculos de dia sem depender do aparelho.
function calendarioDaClinica(data) {
  const partes = Object.fromEntries(formatoClinica.formatToParts(data).map(({ type, value }) => [type, value]));
  return new Date(Date.UTC(partes.year, partes.month - 1, partes.day, partes.hour, partes.minute, partes.second));
}

function lerDataHora(valor) {
  if (typeof valor !== "string") return null;
  const iso = valor.trim().replace(" ", "T");
  const semFuso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?$/.test(iso);
  const data = new Date(semFuso ? `${iso}Z` : iso);
  if (!Number.isFinite(data.getTime())) return null;
  if (!semFuso) return data;

  // DATETIME sem offset representa o horário local da clínica.
  const segundo = Math.floor(data.getTime() / 1000) * 1000;
  const deslocamento = calendarioDaClinica(data).getTime() - segundo;
  return new Date(data.getTime() - deslocamento);
}

function adaptarConsulta(item, medicosPorId) {
  const inicio = lerDataHora(item.data_hora_inicio);
  const fim = lerDataHora(item.data_hora_fim);
  if (!inicio || !fim || fim <= inicio) throw new Error("Horário de consulta inválido.");

  const medicoId = String(item.medico_id);
  return {
    id: item.id,
    pacienteId: item.paciente_id,
    paciente: item.nome_paciente || "Paciente não informado",
    fotoPaciente: item.foto_paciente,
    telefone: item.telefone_paciente,
    email: item.email_paciente,
    medicoId,
    medico: item.nome_medico || "Médico não informado",
    fotoMedico: item.foto_medico,
    especialidadeId: medicosPorId.get(medicoId)?.especialidadeId,
    especialidade: item.especialidade || "Especialidade não informada",
    inicio,
    fim,
    dia: inicioDoDia(inicio),
    status: item.status,
    motivo: item.motivo_consulta || "Motivo não informado",
    criadoEm: lerDataHora(item.criado_em),
  };
}

function inicioDoDia(data) {
  return calendarioDaClinica(data).setUTCHours(0, 0, 0, 0);
}

function diferencaEmDias(data, agora) {
  return Math.round((inicioDoDia(data) - inicioDoDia(agora)) / 86400000);
}

function formatarHora(data) {
  const calendario = calendarioDaClinica(data);
  return `${doisDigitos(calendario.getUTCHours())}:${doisDigitos(calendario.getUTCMinutes())}`;
}

function formatarDiaCurto(data, agora) {
  const diff = diferencaEmDias(data, agora);
  const calendario = calendarioDaClinica(data);
  const base = `${calendario.getUTCDate()} ${MESES[calendario.getUTCMonth()]}`;
  if (diff === 0) return `Hoje, ${base}`;
  if (diff === 1) return `Amanhã, ${base}`;
  if (diff === -1) return `Ontem, ${base}`;
  return `${DIAS[calendario.getUTCDay()]}, ${base}`;
}

function formatarDataCompleta(data) {
  const calendario = calendarioDaClinica(data);
  return `${DIAS_EXTENSO[calendario.getUTCDay()]}, ${calendario.getUTCDate()} de ${MESES_EXTENSO[calendario.getUTCMonth()]} de ${calendario.getUTCFullYear()}`;
}

function formatarCriadoEm(data) {
  if (!data) return "Não informado";
  const calendario = calendarioDaClinica(data);
  return `${calendario.getUTCDate()} ${MESES[calendario.getUTCMonth()]} ${calendario.getUTCFullYear()} às ${formatarHora(data)}`;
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
  if (agora < consulta.fim) return "andamento";
  return "encerrada";
}

function podeConfirmarConsulta(consulta, agora) {
  return consulta?.status === "pendente" && consulta.inicio > agora;
}

function podeCancelarConsulta(consulta, agora) {
  return podeConfirmarConsulta(consulta, agora) ||
    (consulta?.status === "agendado" && consulta.inicio > agora);
}

function podeRegistrarDesfecho(consulta, agora) {
  return consulta?.status === "agendado" && consulta.fim <= agora;
}

// Regras de negócio: quais ações a secretária vê em cada situação
function acoesDisponiveis(consulta, fase) {
  if (consulta.status === "pendente" && fase === "futura") {
    return ["confirmar", "cancelar"];
  }
  if (consulta.status === "agendado") {
    if (fase === "futura") return ["cancelar"];
    if (fase === "encerrada") return ["concluir", "falta"];
  }
  return [];
}

// Pequeno aviso contextual que ajuda a priorizar o trabalho
function etiquetaDaFase(consulta, fase, agora) {
  const ativa = consulta.status === "pendente" || consulta.status === "agendado";
  if (!ativa) return null;

  if (fase === "andamento" && consulta.status === "agendado") {
    return { rotulo: "Em andamento", ...TONS.sucesso };
  }
  if (fase === "encerrada" && consulta.status === "agendado") {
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
  const tema = Object.hasOwn(STATUS, status) ? STATUS[status] : STATUS_DESCONHECIDO;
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
        compacto ? styles.botaoAcaoQuadrado : styles.botaoAcaoComRotulo,
        principal && styles.botaoAcaoPrincipal,
        principal
          ? { backgroundColor: tom.cor, borderColor: tom.cor }
          : { backgroundColor: tom.fundo, borderColor: tom.fundo },
      ]}
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={acao.rotulo}
      accessibilityState={{ disabled: !onPress }}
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

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <Text style={styles.identificador}>AG-{consulta.id}</Text>
        <SeloStatus status={consulta.status} />
      </View>

      <View style={styles.pacienteLinha}>
        <AvatarMedicoPaciente
          foto={consulta.fotoPaciente}
          style={styles.avatar}
          accessibilityLabel="Foto de perfil do paciente"
        >
          <Text style={styles.avatarTexto}>{iniciais(consulta.paciente)}</Text>
        </AvatarMedicoPaciente>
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
              {formatarHora(consulta.inicio)} – {formatarHora(consulta.fim)}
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
            compacto={chave === "cancelar" && acoes.includes("confirmar")}
            onPress={onAcao && Object.hasOwn(CONFIRMACOES, chave) ? () => onAcao(chave, consulta) : undefined}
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

function EstadoErro({ mensagem, onTentarNovamente }) {
  return (
    <View style={styles.vazio} accessibilityLiveRegion="polite">
      <View style={styles.vazioIcone}>
        <XCircle size={36} color={cores.primaria} strokeWidth={1.8} />
      </View>
      <Text style={styles.vazioTitulo}>Não foi possível carregar os dados</Text>
      <Text style={styles.vazioTexto}>{mensagem}</Text>
      <Pressionavel style={styles.vazioBotao} onPress={onTentarNovamente} accessibilityRole="button">
        <Text style={styles.vazioBotaoTexto}>Tentar novamente</Text>
      </Pressionavel>
    </View>
  );
}

function AvisoConfirmacao({ mensagem }) {
  const opacidade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animacao = Animated.timing(opacidade, { toValue: 1, duration: 180, useNativeDriver: true });
    animacao.start();
    return () => animacao.stop();
  }, [opacidade]);

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        styles.aviso,
        {
          opacity: opacidade,
          transform: [{ translateY: opacidade.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }],
        },
      ]}
    >
      <Check size={16} color="#FFFFFF" strokeWidth={3} />
      <Text style={styles.avisoTexto}>{mensagem}</Text>
    </Animated.View>
  );
}

function ModalConfirmacao({ acao, consulta, agora, confirmando, podeConfirmar, erro, onConfirmar, onFechar }) {
  const { Icone, tom } = ACOES[acao];
  const tema = TONS[tom];
  const textos = CONFIRMACOES[acao];

  return (
    <Modal
      visible={!!consulta}
      transparent
      animationType="fade"
      onRequestClose={onFechar}
      statusBarTranslucent
    >
      <View style={styles.confirmaOverlay}>
        <Pressable
          style={styles.overlayToque}
          onPress={onFechar}
          disabled={confirmando}
          accessibilityLabel="Fechar"
        />
        <View style={styles.confirmaCard}>
          <View style={[styles.confirmaIcone, { backgroundColor: tema.fundo }]}>
            <Icone size={26} color={tema.cor} strokeWidth={2.2} />
          </View>
          <Text style={styles.confirmaTitulo}>{textos.titulo}</Text>
          <Text style={styles.confirmaTexto}>{textos.descricao}</Text>

          {consulta && (
            <View style={styles.confirmaResumo}>
              <Text style={styles.confirmaResumoNome}>{consulta.paciente}</Text>
              <Text style={styles.confirmaResumoLinha}>
                {consulta.medico}, {consulta.especialidade}
              </Text>
              <Text style={styles.confirmaResumoLinha}>
                {formatarDiaCurto(consulta.inicio, agora)} às {formatarHora(consulta.inicio)}
              </Text>
            </View>
          )}

          {erro ? (
            <Text style={[styles.confirmaTexto, { color: cores.vermelhoTexto }]} accessibilityRole="alert">
              {erro}
            </Text>
          ) : null}

          <View style={styles.confirmaBotoes}>
            <Pressionavel
              style={[styles.confirmaBotao, styles.confirmaBotaoVoltar]}
              onPress={onFechar}
              disabled={confirmando}
              accessibilityRole="button"
              accessibilityState={{ disabled: confirmando }}
            >
              <Text style={styles.botaoSecundarioTexto}>{textos.voltar}</Text>
            </Pressionavel>
            <Pressionavel
              style={[styles.confirmaBotao, { backgroundColor: podeConfirmar ? tema.cor : cores.cinza }]}
              onPress={onConfirmar}
              disabled={confirmando || !podeConfirmar}
              accessibilityRole="button"
              accessibilityLabel={confirmando ? textos.andamento : textos.rotulo}
              accessibilityState={{ disabled: confirmando || !podeConfirmar, busy: confirmando }}
            >
              {confirmando ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.botaoPrimarioTexto} numberOfLines={1}>{textos.rotulo}</Text>
              )}
            </Pressionavel>
          </View>
        </View>
      </View>
    </Modal>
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

function LinhaInfo({ Icone, rotulo, valor, onPress, fotoMedico }) {
  const conteudo = (
    <>
      <AvatarMedicoPaciente foto={fotoMedico} style={styles.infoIcone}>
        <Icone size={17} color={cores.primaria} />
      </AvatarMedicoPaciente>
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
  const pacienteId = consulta?.pacienteId;
  const fotoPacienteAgendamento = consulta?.fotoPaciente;
  const [fotoPaciente, setFotoPaciente] = useState(null);

  useEffect(() => {
    if (!visivel || pacienteId == null || fotoPacienteAgendamento) return;

    const controller = new AbortController();
    const { signal } = controller;
    api.get(`/usuarios/${pacienteId}`, { signal })
      .then(({ data }) => {
        if (!signal.aborted) setFotoPaciente(data.foto_perfil);
      })
      .catch(() => {
        if (!signal.aborted) setFotoPaciente(null);
      });

    return () => controller.abort();
  }, [visivel, pacienteId, fotoPacienteAgendamento]);

  if (!consulta) return null;
  const fase = faseDaConsulta(consulta, agora);
  const etiqueta = etiquetaDaFase(consulta, fase, agora);
  const duracao = Math.round((consulta.fim - consulta.inicio) / 60000);
  const telefone = consulta.telefone?.replace(/[^\d+]/g, "");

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
        <Text style={styles.identificador}>AG-{consulta.id}</Text>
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
            <AvatarMedicoPaciente
              foto={fotoPacienteAgendamento || fotoPaciente}
              style={styles.avatar}
              accessibilityLabel="Foto de perfil do paciente"
            >
              <Text style={styles.avatarTexto}>{iniciais(consulta.paciente)}</Text>
            </AvatarMedicoPaciente>
            <View style={styles.pacienteInfo}>
              <Text style={styles.pacienteNome}>{consulta.paciente}</Text>
            </View>
          </View>
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Phone}
            rotulo="Telefone"
            valor={consulta.telefone || "Não informado"}
            onPress={telefone ? () => abrir(`tel:${telefone}`) : undefined}
          />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Mail}
            rotulo="E-mail"
            valor={consulta.email || "Não informado"}
            onPress={consulta.email ? () => abrir(`mailto:${consulta.email}`) : undefined}
          />
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Consulta</Text>
        <View style={styles.caixa}>
          <LinhaInfo
            Icone={Stethoscope}
            rotulo="Médico"
            valor={consulta.medico}
            fotoMedico={consulta.fotoMedico}
          />
          <View style={styles.infoSeparador} />
          <LinhaInfo Icone={CheckCheck} rotulo="Especialidade" valor={consulta.especialidade} />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={CalendarDays}
            rotulo="Data"
            valor={formatarDataCompleta(consulta.inicio)}
          />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Clock}
            rotulo="Horário"
            valor={`${formatarHora(consulta.inicio)} às ${formatarHora(consulta.fim)} (${duracao} min)`}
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
    (m) => rascunho.especialidade === "todas" || m.especialidadeId === rascunho.especialidade
  );

  const escolherEspecialidade = (especialidade) =>
    setRascunho((atual) => {
      const medicoAindaValido = medicos.some(
        (m) =>
          m.id === atual.medico && (especialidade === "todas" || m.especialidadeId === especialidade)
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
        opcoes={[{ valor: "todas", label: "Todas" }, ...especialidades.map((e) => ({ valor: String(e.id), label: e.nome }))]}
        valor={rascunho.especialidade}
        onSelecionar={escolherEspecialidade}
      />
      <GrupoOpcoes
        titulo="Médico"
        opcoes={[{ valor: "todos", label: "Todos" }, ...medicosVisiveis.map((m) => ({ valor: m.id, label: m.nome }))]}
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
const LISTA_VAZIA = [];

export default function GerenciarConsultas({ navigation }) {
  const { usuario, token, carregando: carregandoAuth } = useAuth();
  const [dados, setDados] = useState(null);
  const [carregamento, setCarregamento] = useState("inicial");
  const [erro, setErro] = useState("");
  const requisicaoAtual = useRef(null);
  const [agora, setAgora] = useState(() => new Date());
  const [busca, setBusca] = useState("");
  const [statusFiltro, setStatusFiltro] = useState("todas");
  const [filtros, setFiltros] = useState(FILTROS_PADRAO);
  const [resumoAtivo, setResumoAtivo] = useState(null);
  const [filtrosAberto, setFiltrosAberto] = useState(false);
  const [detalheId, setDetalheId] = useState(null);
  const [confirmacao, setConfirmacao] = useState({ acao: "confirmar", consulta: null });
  const [confirmando, setConfirmando] = useState(false);
  const [erroConfirmacao, setErroConfirmacao] = useState("");
  const [avisoConfirmacao, setAvisoConfirmacao] = useState(null);
  const requisicaoConfirmacao = useRef(null);

  const carregarDados = useCallback(async (atualizar = false) => {
    requisicaoAtual.current?.abort();
    if (!token) {
      setDados(null);
      setErro("Faça login para visualizar os agendamentos.");
      setCarregamento(null);
      return;
    }

    const controlador = new AbortController();
    requisicaoAtual.current = controlador;
    const { signal } = controlador;
    setCarregamento(atualizar ? "atualizando" : "inicial");
    setErro("");

    try {
      const [agendamentos, medicos, especialidades] = await Promise.all([
        api.get("/agendamentos", { signal }),
        api.get("/medicos", { signal }),
        api.get("/especialidades", { signal }),
      ]);
      if (signal.aborted) return;
      if (![agendamentos.data, medicos.data, especialidades.data].every(Array.isArray)) {
        throw new Error("Resposta inesperada do servidor.");
      }

      const catalogoMedicos = medicos.data.map((medico) => ({
        id: String(medico.id),
        nome: medico.nome,
        especialidadeId: medico.especialidade_id == null ? null : String(medico.especialidade_id),
      })).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
      const medicosPorId = new Map(catalogoMedicos.map((medico) => [medico.id, medico]));

      setDados({
        token,
        consultas: agendamentos.data.map((item) => adaptarConsulta(item, medicosPorId)),
        medicos: catalogoMedicos,
        especialidades: especialidades.data,
      });
      setAgora(new Date());
    } catch (error) {
      if (signal.aborted) return;
      const status = error.response?.status;
      if (status === 401 || status === 403) setDados(null);
      setErro(error.response?.data?.erro || "Tente novamente em instantes.");
    } finally {
      if (!signal.aborted) {
        setCarregamento(null);
        requisicaoAtual.current = null;
        controlador.abort();
      }
    }
  }, [token]);

  useFocusEffect(useCallback(() => {
    if (carregandoAuth) return;
    setAgora(new Date());
    carregarDados();
    const intervalo = setInterval(() => setAgora(new Date()), 30000);
    return () => {
      clearInterval(intervalo);
      requisicaoAtual.current?.abort();
    };
  }, [carregandoAuth, carregarDados]));

  useEffect(() => {
    setConfirmacao({ acao: "confirmar", consulta: null });
    setConfirmando(false);
    setAvisoConfirmacao(null);
    return () => {
      requisicaoConfirmacao.current?.abort();
      requisicaoConfirmacao.current = null;
    };
  }, [token]);

  useEffect(() => {
    if (avisoConfirmacao === null) return;
    const temporizador = setTimeout(() => setAvisoConfirmacao(null), 2600);
    return () => clearTimeout(temporizador);
  }, [avisoConfirmacao]);

  const dadosAtuais = dados?.token === token ? dados : null;
  const consultas = dadosAtuais?.consultas ?? LISTA_VAZIA;
  const medicos = dadosAtuais?.medicos ?? LISTA_VAZIA;
  const especialidades = dadosAtuais?.especialidades ?? LISTA_VAZIA;
  const hoje = inicioDoDia(agora);
  const administrador = !!token && usuario?.tipo === "admin";
  const { acao, consulta: consultaDoModal } = confirmacao;
  const textosConfirmacao = CONFIRMACOES[acao];
  const consultaSelecionada = consultaDoModal ? consultas.find((c) => c.id === consultaDoModal.id) : null;
  const confirmacaoDisponivel = administrador && textosConfirmacao.podeExecutar(consultaSelecionada, agora);

  useFocusEffect(useCallback(() => {
    let proximaMudanca = Infinity;
    for (const consulta of consultas) {
      if (podeCancelarConsulta(consulta, agora)) {
        proximaMudanca = Math.min(proximaMudanca, consulta.inicio.getTime());
      }
      if (consulta.status === "agendado" && consulta.fim > agora) {
        proximaMudanca = Math.min(proximaMudanca, consulta.fim.getTime());
      }
    }
    const espera = Math.max(0, proximaMudanca - Date.now());
    if (espera >= 30000) return;
    const temporizador = setTimeout(() => setAgora(new Date()), espera);
    return () => clearTimeout(temporizador);
  }, [agora, consultas]));

  const contadores = useMemo(() => {
    const resultado = {};
    RESUMOS.forEach((r) => {
      resultado[r.chave] = consultas.filter((c) => r.conta(c, agora, hoje)).length;
    });
    return resultado;
  }, [consultas, agora, hoje]);

  const lista = useMemo(() => {
    const termo = normalizar(busca.trim());
    const amanha = hoje + 86400000;
    const daqui7 = hoje + 7 * 86400000;
    const resumo = RESUMOS.find((r) => r.chave === resumoAtivo);

    return consultas
      .filter((c) => {
        if (resumo && !resumo.conta(c, agora, hoje)) return false;
        if (statusFiltro !== "todas" && c.status !== statusFiltro) return false;
        if (filtros.especialidade !== "todas" && c.especialidadeId !== filtros.especialidade) return false;
        if (filtros.medico !== "todos" && c.medicoId !== filtros.medico) return false;

        if (filtros.periodo === "hoje" && c.dia !== hoje) return false;
        if (filtros.periodo === "amanha" && c.dia !== amanha) return false;
        if (filtros.periodo === "semana" && (c.dia < hoje || c.dia >= daqui7)) return false;

        if (termo && !normalizar(`${c.paciente} ${c.medico}`).includes(termo)) return false;
        return true;
      })
      .sort(ORDENADORES[filtros.ordem]);
  }, [consultas, agora, hoje, busca, statusFiltro, filtros, resumoAtivo]);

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
    filtros.periodo !== "todos" ||
    resumoAtivo !== null;

  const limparTudo = () => {
    setBusca("");
    setStatusFiltro("todas");
    setFiltros(FILTROS_PADRAO);
    setResumoAtivo(null);
  };

  const alternarResumo = ({ chave, preset }) => {
    const desativar = resumoAtivo === chave;
    setResumoAtivo(desativar ? null : chave);
    setStatusFiltro(desativar ? "todas" : preset.status);
    setFiltros((atual) => ({ ...atual, periodo: desativar ? "todos" : preset.periodo }));
  };

  const voltar = () => {
    if (navigation?.canGoBack?.()) navigation.goBack();
  };

  const abrirConfirmacao = (chave, consulta) => {
    if (!administrador || requisicaoConfirmacao.current) return;
    const momento = new Date();
    setAgora(momento);
    if (!CONFIRMACOES[chave].podeExecutar(consulta, momento)) return;
    setErroConfirmacao("");
    setConfirmacao({ acao: chave, consulta });
  };

  const fecharConfirmacao = () => {
    if (!requisicaoConfirmacao.current) setConfirmacao((atual) => ({ ...atual, consulta: null }));
  };

  const confirmarAcao = async () => {
    if (!administrador || !consultaDoModal || requisicaoConfirmacao.current) return;
    const momento = new Date();
    setAgora(momento);
    if (!textosConfirmacao.podeExecutar(consultaSelecionada, momento)) {
      setErroConfirmacao(textosConfirmacao.indisponivel);
      return;
    }

    const { id } = consultaSelecionada;
    const controlador = new AbortController();
    requisicaoConfirmacao.current = controlador;
    const { signal } = controlador;
    setConfirmando(true);
    setErroConfirmacao("");

    try {
      const cancelando = acao === "cancelar";
      const { status } = textosConfirmacao;
      const { data } = cancelando
        ? await api.patch(`/agendamentos/${id}/cancelar`, undefined, { signal })
        : await api.patch(`/agendamentos/${id}/status`, { status }, { signal });
      if (signal.aborted) return;
      const respostaValida = cancelando
        ? typeof data?.mensagem === "string"
        : data?.agendamento?.status === status && String(data.agendamento.id) === String(id);
      if (!respostaValida) {
        throw new Error("Resposta inesperada ao atualizar agendamento.");
      }

      setDados((atuais) => atuais?.token === token ? {
        ...atuais,
        consultas: atuais.consultas.map((consulta) =>
          consulta.id === id ? { ...consulta, status } : consulta
        ),
      } : atuais);
      setConfirmacao({ acao, consulta: null });
      setAvisoConfirmacao({ chave: `${acao}-${id}`, mensagem: textosConfirmacao.sucesso });
      if (navigation?.isFocused?.()) carregarDados();
    } catch (error) {
      if (signal.aborted) return;
      setErroConfirmacao(error.response?.data?.erro || textosConfirmacao.erro);
      if (navigation?.isFocused?.() && (!error.response || [400, 404, 409].includes(error.response.status))) {
        carregarDados();
      }
    } finally {
      if (requisicaoConfirmacao.current === controlador) {
        requisicaoConfirmacao.current = null;
        setConfirmando(false);
      }
    }
  };

  const consultaDetalhe = consultas.find((c) => c.id === detalheId) || null;
  const calendarioHoje = new Date(hoje);
  const subtituloData = `Agenda de ${DIAS_EXTENSO[calendarioHoje.getUTCDay()]}, ${calendarioHoje.getUTCDate()} de ${MESES_EXTENSO[calendarioHoje.getUTCMonth()]}`;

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
        refreshControl={Platform.OS !== "web" && (
          <RefreshControl
            refreshing={carregamento === "atualizando"}
            onRefresh={() => carregarDados(true)}
            colors={[cores.primaria]}
            tintColor={cores.primaria}
          />
        )}
      >
        <View style={styles.limitador}>
          {/* Resumo 2×2 clicável */}
          <View style={styles.resumoGrade}>
            {RESUMOS.map((r) => (
              <CartaoResumo
                key={r.chave}
                item={r}
                quantidade={dadosAtuais ? contadores[r.chave] : "—"}
                ativo={resumoAtivo === r.chave}
                onPress={() => alternarResumo(r)}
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
                onPress={() => {
                  if (f.chave !== statusFiltro) setResumoAtivo(null);
                  setStatusFiltro(f.chave);
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: ativo }}
              >
                <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>{f.label}</Text>
              </Pressionavel>
            );
          })}
        </ScrollView>

        <View style={styles.limitador}>
          {erro && <EstadoErro mensagem={erro} onTentarNovamente={() => carregarDados()} />}
          {!dadosAtuais && (carregandoAuth || carregamento) && (
            <View style={styles.vazio} accessibilityLiveRegion="polite">
              <ActivityIndicator size="large" color={cores.primaria} />
              <Text style={styles.vazioTexto}>Carregando consultas…</Text>
            </View>
          )}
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

          {lista.length > 0 && (
            <View style={styles.lista}>
              {lista.map((consulta) => (
                <CartaoConsulta
                  key={consulta.id}
                  consulta={consulta}
                  agora={agora}
                  onDetalhes={setDetalheId}
                  onAcao={administrador && !confirmando ? abrirConfirmacao : undefined}
                />
              ))}
            </View>
          )}
          {dadosAtuais && !erro && lista.length === 0 && (
            <EstadoVazio semResultados={consultas.length > 0} onLimpar={limparTudo} />
          )}
        </View>
      </ScrollView>

      {avisoConfirmacao && <AvisoConfirmacao key={avisoConfirmacao.chave} mensagem={avisoConfirmacao.mensagem} />}

      <ModalFiltros
        visivel={filtrosAberto}
        valores={filtros}
        especialidades={especialidades}
        medicos={medicos}
        onFechar={() => setFiltrosAberto(false)}
        onAplicar={(novos) => {
          if (novos.periodo !== filtros.periodo) setResumoAtivo(null);
          setFiltros(novos);
          setFiltrosAberto(false);
        }}
      />

      <ModalDetalhes
        key={consultaDetalhe?.pacienteId}
        visivel={detalheId !== null}
        consulta={consultaDetalhe}
        agora={agora}
        onFechar={() => setDetalheId(null)}
      />

      <ModalConfirmacao
        acao={acao}
        consulta={consultaSelecionada ?? consultaDoModal}
        agora={agora}
        confirmando={confirmando}
        podeConfirmar={confirmacaoDisponivel}
        erro={erroConfirmacao || (consultaDoModal && !confirmando && !confirmacaoDisponivel
          ? textosConfirmacao.indisponivel
          : "")}
        onConfirmar={confirmarAcao}
        onFechar={fecharConfirmacao}
      />
    </SafeAreaView>
  );
}
