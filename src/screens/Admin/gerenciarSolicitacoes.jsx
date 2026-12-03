import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  KeyboardAvoidingView,
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  StatusBar,
  RefreshControl,
  Platform,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AvatarMedicoPaciente from "../../components/AvatarMedicoPaciente";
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
  Inbox,
  SearchX,
  Check,
  ClipboardCheck,
  AlertTriangle,
  PartyPopper,
  UserRound,
} from "lucide-react-native";

import styles, { cores } from "../../styles/Admin/gerenciarSolicitacoes";
import { useAuth } from "../../context/authContext";
import { api } from "../../services/api";
import {
  aprovarSolicitacaoAgendamento,
  buscarSolicitacoesAgendamento,
  recusarSolicitacaoAgendamento,
} from "../../services/solicitacoesAgendamento";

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
  { valor: "padrao", label: "Padrão por status" },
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
  ordem: "padrao",
};

const STATUS_INICIAL = "pendente";
const LISTA_VAZIA = [];
const ERRO_HORARIO_INDISPONIVEL = "O horário solicitado está indisponível na agenda do médico.";

const ORDENADORES = {
  recentes: (a, b) => (b.enviadoEm?.getTime() ?? -Infinity) - (a.enviadoEm?.getTime() ?? -Infinity),
  antigas: (a, b) => (a.enviadoEm?.getTime() ?? Infinity) - (b.enviadoEm?.getTime() ?? Infinity),
  proxima: (a, b, agora) => {
    if (!a.dataOriginal || !b.dataOriginal) return Number(!a.dataOriginal) - Number(!b.dataOriginal);
    const passouA = a.dataOriginal < agora;
    const passouB = b.dataOriginal < agora;
    if (passouA !== passouB) return passouA ? 1 : -1;
    return passouA ? b.dataOriginal - a.dataOriginal : a.dataOriginal - b.dataOriginal;
  },
  paciente: (a, b) => a.paciente.localeCompare(b.paciente, "pt-BR"),
};

function ordenarPorStatus(a, b) {
  const pendenteA = a.status === "pendente";
  const pendenteB = b.status === "pendente";
  if (pendenteA !== pendenteB) return pendenteA ? -1 : 1;
  return pendenteA ? ORDENADORES.antigas(a, b) : ORDENADORES.recentes(a, b);
}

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

// Representa o calendário da clínica em UTC para evitar deslocamentos pelo fuso do aparelho.
function calendarioDaClinica(data) {
  const partes = Object.fromEntries(formatoClinica.formatToParts(data).map(({ type, value }) => [type, value]));
  return new Date(Date.UTC(partes.year, partes.month - 1, partes.day, partes.hour, partes.minute, partes.second));
}

function lerDataHora(valor) {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}/.test(valor)) return null;
  const iso = valor.replace(" ", "T");
  const temFuso = /(?:Z|[+-]\d{2}:?\d{2})$/.test(iso);
  const data = new Date(temFuso ? iso : `${iso}Z`);
  if (!Number.isFinite(data.getTime())) return null;
  return temFuso ? calendarioDaClinica(data) : data;
}

function adaptarSolicitacao(item, medicosPorId) {
  if (!item?.id || !Object.hasOwn(STATUS, item.status) || !Object.hasOwn(TIPOS, item.tipo)) {
    throw new Error("Solicitação inválida na resposta do servidor.");
  }

  const medicoId = String(item.medico_id);
  return {
    id: item.id,
    paciente: item.nome_paciente || "Paciente não informado",
    fotoPaciente: item.foto_paciente,
    medicoId,
    medico: item.nome_medico || "Médico não informado",
    fotoMedico: item.foto_medico,
    especialidadeId: medicosPorId.get(medicoId)?.especialidadeId,
    especialidade: item.especialidade || "Especialidade não informada",
    tipo: item.tipo,
    status: item.status,
    motivo: item.motivo?.trim() || "Motivo não informado.",
    motivoRecusa: item.motivo_recusa?.trim(),
    enviadoEm: lerDataHora(item.solicitado_em),
    dataOriginal: lerDataHora(item.data_hora_inicio_original),
    dataAtual: lerDataHora(item.data_hora_inicio),
    statusAgendamento: item.status_agendamento,
    novaData: item.nova_data && item.novo_horario
      ? lerDataHora(`${item.nova_data}T${item.novo_horario}`)
      : null,
    analisadoEm: lerDataHora(item.analisado_em),
    analisadoPor: item.analisado_por == null
      ? "Responsável não informado"
      : `Usuário #${item.analisado_por}`,
  };
}

function impedimentoDaAnalise(solicitacao) {
  if (!solicitacao) return "Solicitação não encontrada.";
  if (solicitacao.status !== "pendente") return "A solicitação já foi analisada.";
  return "";
}

function impedimentoDaAprovacao(solicitacao, agora) {
  const impedimento = impedimentoDaAnalise(solicitacao);
  if (impedimento) return impedimento;

  if (solicitacao.statusAgendamento !== "agendado" || !solicitacao.dataAtual || solicitacao.dataAtual <= agora) {
    return "A consulta precisa estar confirmada e ainda não ter começado.";
  }
  if (solicitacao.tipo === "reagendamento" && (!solicitacao.novaData || solicitacao.novaData <= agora)) {
    return "O novo horário precisa ser válido e estar no futuro.";
  }
  return "";
}

function inicioDoDia(data) {
  const d = new Date(data);
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

function diferencaEmDias(data, agora) {
  return Math.round((inicioDoDia(data) - inicioDoDia(agora)) / 86400000);
}

function formatarHora(data) {
  return data ? `${doisDigitos(data.getUTCHours())}:${doisDigitos(data.getUTCMinutes())}` : "Indisponível";
}

function formatarDiaCurto(data, agora) {
  if (!data) return "Data indisponível";
  const diff = diferencaEmDias(data, agora);
  const base = `${data.getUTCDate()} ${MESES[data.getUTCMonth()]}`;
  if (diff === 0) return `Hoje, ${base}`;
  if (diff === 1) return `Amanhã, ${base}`;
  if (diff === -1) return `Ontem, ${base}`;
  return `${DIAS[data.getUTCDay()]}, ${base}`;
}

function formatarEnvio(data, agora) {
  const diff = diferencaEmDias(data, agora);
  if (diff === 0) return `Enviada hoje às ${formatarHora(data)}`;
  if (diff === -1) return `Enviada ontem às ${formatarHora(data)}`;
  return `Enviada em ${formatarDataHora(data)}`;
}

function formatarDataCompleta(data) {
  if (!data) return "Data indisponível";
  return `${DIAS_EXTENSO[data.getUTCDay()]}, ${data.getUTCDate()} de ${MESES_EXTENSO[data.getUTCMonth()]} de ${data.getUTCFullYear()}`;
}

function formatarDataHora(data) {
  if (!data) return "Data e horário indisponíveis";
  return `${data.getUTCDate()} ${MESES[data.getUTCMonth()]} ${data.getUTCFullYear()} às ${formatarHora(data)}`;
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
      accessibilityLabel={`${tema.plural}: ${quantidade ?? "total indisponível"}`}
      accessibilityState={{ selected: ativo }}
    >
      <View style={[styles.resumoIcone, { backgroundColor: tema.fundo }]}>
        <Icone size={18} color={tema.texto} strokeWidth={2.3} />
      </View>
      <Text style={styles.resumoNumero}>{quantidade ?? "—"}</Text>
      <Text style={styles.resumoRotulo}>{tema.plural}</Text>
    </Pressionavel>
  );
}

function BlocoData({ rotulo, data, agora, destaque, indisponivel }) {
  const corIcone = indisponivel ? cores.vermelhoTexto : destaque ? cores.primaria : cores.textoSuave;
  return (
    <View style={[
      styles.blocoData,
      destaque && styles.blocoDataDestaque,
      indisponivel && styles.blocoDataIndisponivel,
    ]}>
      <Text style={[
        styles.blocoDataRotulo,
        destaque && styles.blocoDataRotuloDestaque,
        indisponivel && styles.blocoDataRotuloIndisponivel,
      ]}>
        {rotulo}
      </Text>
      <Text style={styles.blocoDataValor} numberOfLines={1}>
        {formatarDiaCurto(data, agora)}
      </Text>
      <View style={styles.blocoDataHoraLinha}>
        <Clock size={13} color={corIcone} />
        <Text style={styles.blocoDataHora} numberOfLines={1}>
          {formatarHora(data)}
        </Text>
      </View>
    </View>
  );
}

function ComparacaoHorarios({ solicitacao, agora, indisponivel }) {
  return (
    <View style={styles.comparacao}>
      <BlocoData
        rotulo="Original"
        data={solicitacao.dataOriginal}
        agora={agora}
      />
      <View style={[styles.seta, indisponivel && styles.setaIndisponivel]}>
        <ArrowRight size={15} color={indisponivel ? cores.vermelhoTexto : cores.primaria} strokeWidth={2.5} />
      </View>
      <BlocoData
        rotulo="Solicitado"
        data={solicitacao.novaData}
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
          {formatarDiaCurto(solicitacao.dataOriginal, agora)}
        </Text>
      </View>
      <View style={styles.consultaItem}>
        <Clock size={17} color={cores.primaria} />
        <Text style={styles.consultaTexto} numberOfLines={1}>
          {formatarHora(solicitacao.dataOriginal)}
        </Text>
      </View>
    </View>
  );
}

function AvisoIndisponivel({ texto }) {
  return (
    <View style={styles.alertaConflito} accessibilityLiveRegion="polite">
      <AlertTriangle size={16} color={cores.vermelhoTexto} strokeWidth={2.4} />
      <Text style={styles.alertaConflitoTexto}>{texto}</Text>
    </View>
  );
}

function AvatarPaciente({ solicitacao }) {
  return (
    <AvatarMedicoPaciente
      foto={solicitacao.fotoPaciente}
      style={styles.avatar}
      accessibilityLabel="Foto de perfil do paciente"
    >
      <Text style={styles.avatarTexto}>{iniciais(solicitacao.paciente)}</Text>
    </AvatarMedicoPaciente>
  );
}

function CartaoSolicitacao({ solicitacao, agora, onAbrir, indisponivel }) {
  const pendente = solicitacao.status === "pendente";

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <EtiquetaTipo tipo={solicitacao.tipo} />
        <SeloStatus status={solicitacao.status} />
      </View>
      <Text style={styles.identificador}>SOL-{solicitacao.id}</Text>

      <View style={styles.pacienteLinha}>
        <AvatarPaciente solicitacao={solicitacao} />
        <View style={styles.pacienteInfo}>
          <Text style={styles.pacienteNome} numberOfLines={1}>
            {solicitacao.paciente}
          </Text>
          <Text style={styles.pacienteEnvio} numberOfLines={1}>
            {solicitacao.enviadoEm ? formatarEnvio(solicitacao.enviadoEm, agora) : "Data de envio indisponível"}
          </Text>
        </View>
      </View>

      <View style={styles.painel}>
        <View style={styles.painelLinha}>
          <AvatarMedicoPaciente foto={solicitacao.fotoMedico} style={styles.infoIcone}>
            <Stethoscope size={17} color={cores.primaria} />
          </AvatarMedicoPaciente>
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
            <ComparacaoHorarios solicitacao={solicitacao} agora={agora} indisponivel={indisponivel} />
          ) : (
            <ConsultaACancelar solicitacao={solicitacao} agora={agora} />
          )}
          {indisponivel && <AvisoIndisponivel texto="Horário solicitado indisponível" />}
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

function EstadoVazio({ variante, onLimpar, mensagem, onTentarNovamente }) {
  const config = {
    emDia: {
      Icone: PartyPopper,
      titulo: "Tudo em dia!",
      texto: "Não há solicitações aguardando análise no momento. Novos pedidos dos pacientes aparecerão aqui.",
      acao: "Ver todas as solicitações",
    },
    semResultados: {
      Icone: SearchX,
      titulo: "Nenhuma solicitação encontrada",
      texto: "Nenhuma solicitação corresponde à busca ou aos filtros selecionados. Tente outro paciente, médico ou período.",
      acao: "Limpar filtros",
    },
    vazio: {
      Icone: Inbox,
      titulo: "Nenhuma solicitação recebida",
      texto: "Quando um paciente pedir reagendamento ou cancelamento, a solicitação aparecerá aqui para análise.",
    },
    erro: {
      Icone: AlertTriangle,
      titulo: "Não foi possível carregar os dados",
      texto: mensagem,
      acao: "Tentar novamente",
    },
  }[variante];
  const Icone = config.Icone;
  const onPress = variante === "erro" ? onTentarNovamente : onLimpar;

  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <Icone size={36} color={cores.primaria} strokeWidth={1.8} />
      </View>
      <Text style={styles.vazioTitulo}>{config.titulo}</Text>
      <Text style={styles.vazioTexto}>{config.texto}</Text>
      {config.acao && onPress && (
        <Pressionavel style={styles.vazioBotao} onPress={onPress} accessibilityRole="button">
          <Text style={styles.vazioBotaoTexto}>{config.acao}</Text>
        </Pressionavel>
      )}
    </View>
  );
}

function Aviso({ mensagem }) {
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
      style={[styles.aviso, { opacity: opacidade }]}
    >
      <Check size={16} color="#FFFFFF" strokeWidth={3} />
      <Text style={styles.avisoTexto}>{mensagem}</Text>
    </Animated.View>
  );
}

function FolhaInferior({ visivel, titulo, onFechar, children, rodape, confirmacao, aviso }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal
      visible={visivel}
      transparent
      animationType="slide"
      onRequestClose={onFechar}
      statusBarTranslucent
    >
      {confirmacao ?? <View style={styles.overlay}>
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
      </View>}
      {aviso && <Aviso mensagem={aviso} />}
    </Modal>
  );
}

function ModalConfirmacao({
  solicitacao, acao, motivoRecusa, onAlterarMotivo, confirmando, impedimento, erro, onConfirmar, onFechar,
}) {
  const recusando = acao === "recusar";
  const reagendamento = solicitacao.tipo === "reagendamento";
  const rotulo = recusando ? "Recusar" : "Aprovar";
  const carregamento = recusando ? "Recusando solicitação" : "Aprovando solicitação";
  const cor = recusando ? cores.vermelho : cores.verde;
  const fundo = recusando ? cores.vermelhoSuave : cores.verdeSuave;
  const Icone = recusando ? XCircle : CheckCircle2;
  const mensagemErro = erro || impedimento;
  const indisponivel = confirmando || !!impedimento || (recusando && !motivoRecusa.trim());
  const descricaoAprovacao = reagendamento
    ? "A consulta será remarcada para o horário solicitado pelo paciente."
    : "A consulta será cancelada.";
  const itens = reagendamento
    ? [
        `Novo horário: ${formatarDataHora(solicitacao.novaData)}.`,
        "A consulta continuará confirmada.",
      ]
    : [
        `Horário da consulta: ${formatarDataHora(solicitacao.dataAtual)}.`,
        "O horário será liberado na agenda do médico.",
      ];

  return (
    <KeyboardAvoidingView
      style={styles.confirmaOverlay}
      behavior={recusando && Platform.OS === "ios" ? "padding" : undefined}
      accessibilityViewIsModal
    >
      <Pressable
        style={styles.overlayToque}
        onPress={onFechar}
        disabled={confirmando}
        accessibilityLabel="Fechar"
      />
      <View style={styles.confirmaCard}>
        <View style={[styles.confirmaIcone, { backgroundColor: fundo }]}>
          <Icone size={26} color={cor} strokeWidth={2.2} />
        </View>
        <Text style={styles.confirmaTitulo}>
          {rotulo} {reagendamento ? "reagendamento?" : "cancelamento?"}
        </Text>
        <Text style={styles.confirmaTexto}>
          {recusando
            ? "A consulta continuará como está. O paciente poderá ver a justificativa no aplicativo."
            : descricaoAprovacao}
        </Text>
        {recusando ? (
          <View style={styles.recusaCampo}>
            <Text style={styles.recusaRotulo}>Motivo da recusa (obrigatório)</Text>
            <TextInput
              style={styles.recusaInput}
              value={motivoRecusa}
              onChangeText={onAlterarMotivo}
              placeholder="Explique o motivo da recusa"
              placeholderTextColor={cores.textoSuave}
              accessibilityLabel="Motivo da recusa, obrigatório"
              editable={!confirmando}
              multiline
              textAlignVertical="top"
            />
          </View>
        ) : (
          <View style={styles.confirmaLista}>
            {itens.map((item) => (
              <View key={item} style={styles.confirmaItem}>
                <View style={[styles.confirmaItemPonto, { backgroundColor: cor }]} />
                <Text style={styles.confirmaItemTexto}>{item}</Text>
              </View>
            ))}
          </View>
        )}
        {mensagemErro && (
          <View style={{ alignSelf: "stretch" }}>
            <AvisoIndisponivel texto={mensagemErro} />
          </View>
        )}
        <View style={styles.confirmaBotoes}>
          <Pressionavel
            style={[styles.confirmaBotao, styles.confirmaBotaoVoltar]}
            onPress={onFechar}
            disabled={confirmando}
            accessibilityRole="button"
            accessibilityState={{ disabled: confirmando }}
          >
            <Text style={styles.botaoSecundarioTexto}>Voltar</Text>
          </Pressionavel>
          <Pressionavel
            style={[styles.confirmaBotao, { backgroundColor: indisponivel ? cores.cinza : cor }]}
            onPress={onConfirmar}
            disabled={indisponivel}
            accessibilityRole="button"
            accessibilityLabel={confirmando ? carregamento : rotulo}
            accessibilityState={{ disabled: indisponivel, busy: confirmando }}
          >
            {confirmando
              ? <ActivityIndicator color="#FFFFFF" />
              : <Text style={styles.botaoPrimarioTexto}>{rotulo}</Text>}
          </Pressionavel>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

function LinhaInfo({ Icone, rotulo, valor, fotoMedico }) {
  return (
    <View style={styles.infoLinha}>
      <AvatarMedicoPaciente foto={fotoMedico} style={styles.infoIcone}>
        <Icone size={17} color={cores.primaria} />
      </AvatarMedicoPaciente>
      <View style={styles.infoTextos}>
        <Text style={styles.infoRotulo}>{rotulo}</Text>
        <Text style={styles.infoValor}>{valor}</Text>
      </View>
    </View>
  );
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
        ? solicitacao.sincronizandoAnalise
          ? "Dados da análise aguardando atualização."
          : `${formatarDataHora(solicitacao.analisadoEm)} · ${solicitacao.analisadoPor}`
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

function ModalDetalhes({
  visivel,
  solicitacao,
  agora,
  onFechar,
  onAprovar,
  onRecusar,
  impedimento,
  conflito,
  confirmacao,
  aviso,
  erroSincronizacao,
  onSincronizar,
}) {
  if (!solicitacao) return null;
  const pendente = solicitacao.status === "pendente";
  const tema = STATUS[solicitacao.status];
  const reagendamento = solicitacao.tipo === "reagendamento";
  const podeAprovar = !!onAprovar && !impedimento;
  const podeRecusar = !!onRecusar;

  const rodape = pendente ? (
    <>
      <Pressionavel
        style={[styles.botaoRodape, { backgroundColor: cores.vermelhoSuave, opacity: podeRecusar ? 1 : 0.55 }]}
        onPress={onRecusar}
        disabled={!podeRecusar}
        accessibilityRole="button"
        accessibilityState={{ disabled: !podeRecusar }}
      >
        <XCircle size={18} color={cores.vermelhoTexto} strokeWidth={2.3} />
        <Text style={[styles.botaoRodapeTexto, { color: cores.vermelhoTexto }]}>Recusar</Text>
      </Pressionavel>
      <Pressionavel
        style={[styles.botaoRodape, { backgroundColor: cores.verde, opacity: podeAprovar ? 1 : 0.55 }]}
        onPress={onAprovar}
        disabled={!podeAprovar}
        accessibilityRole="button"
        accessibilityState={{ disabled: !podeAprovar }}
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
      titulo={pendente ? "Analisar solicitação" : "Detalhes da solicitação"}
      onFechar={onFechar}
      rodape={rodape}
      confirmacao={confirmacao}
      aviso={aviso}
    >
      <View style={styles.detalheTopo}>
        <EtiquetaTipo tipo={solicitacao.tipo} />
        <SeloStatus status={solicitacao.status} />
      </View>
      <Text style={styles.identificador}>SOL-{solicitacao.id}</Text>

      {conflito && (
        <View style={styles.conflitoCaixa} accessibilityLiveRegion="polite">
          <View style={styles.conflitoIcone}>
            <AlertTriangle size={18} color="#FFFFFF" strokeWidth={2.5} />
          </View>
          <View style={styles.conflitoConteudo}>
            <Text style={styles.conflitoTitulo}>Horário solicitado indisponível</Text>
            <Text style={styles.conflitoTexto}>{conflito}</Text>
          </View>
        </View>
      )}
      {pendente && !!impedimento && <AvisoIndisponivel texto={impedimento} />}

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Paciente</Text>
        <View style={styles.caixa}>
          <View style={[styles.pacienteLinha, { marginTop: 0 }]}>
            <AvatarPaciente solicitacao={solicitacao} />
            <View style={styles.pacienteInfo}>
              <Text style={styles.pacienteNome}>{solicitacao.paciente}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Consulta original</Text>
        <View style={styles.caixa}>
          <LinhaInfo
            Icone={Stethoscope}
            rotulo="Médico"
            valor={solicitacao.medico}
            fotoMedico={solicitacao.fotoMedico}
          />
          <View style={styles.infoSeparador} />
          <LinhaInfo Icone={UserRound} rotulo="Especialidade" valor={solicitacao.especialidade} />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={CalendarDays}
            rotulo="Data"
            valor={formatarDataCompleta(solicitacao.dataOriginal)}
          />
          <View style={styles.infoSeparador} />
          <LinhaInfo
            Icone={Clock}
            rotulo="Horário"
            valor={formatarHora(solicitacao.dataOriginal)}
          />
        </View>
      </View>

      {reagendamento && (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Comparação de horários</Text>
          <ComparacaoHorarios solicitacao={solicitacao} agora={agora} indisponivel={!!conflito} />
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
          {solicitacao.sincronizandoAnalise ? (
            <View style={styles.caixa}>
              {erroSincronizacao ? (
                <>
                  <Text style={styles.caixaTexto}>Não foi possível carregar os dados da análise.</Text>
                  <Pressionavel style={styles.vazioBotao} onPress={onSincronizar} accessibilityRole="button">
                    <Text style={styles.vazioBotaoTexto}>Tentar novamente</Text>
                  </Pressionavel>
                </>
              ) : (
                <ActivityIndicator color={cores.primaria} accessibilityLabel="Carregando dados da análise" />
              )}
            </View>
          ) : <View style={[styles.analise, { backgroundColor: tema.fundo }]}>
            <LinhaInfo Icone={UserRound} rotulo="Analisada por" valor={solicitacao.analisadoPor} />
            <View style={styles.infoSeparador} />
            <LinhaInfo
              Icone={CalendarDays}
              rotulo="Data da análise"
              valor={formatarDataHora(solicitacao.analisadoEm)}
            />
          </View>}
        </View>
      )}

      {solicitacao.status === "recusada" && (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Motivo da recusa</Text>
          <View style={styles.caixa}>
            <Text style={styles.caixaTexto}>
              {solicitacao.motivoRecusa || "Justificativa não registrada."}
            </Text>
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
export default function GerenciarSolicitacoes({ navigation }) {
  const { usuario, token, carregando: carregandoAuth } = useAuth();
  const [dados, setDados] = useState(null);
  const [falha, setFalha] = useState(null);
  const [atualizando, setAtualizando] = useState(false);
  const requisicaoAtual = useRef(null);
  const [agora, setAgora] = useState(() => calendarioDaClinica(new Date()));
  const [busca, setBusca] = useState("");
  const [statusFiltro, setStatusFiltro] = useState(STATUS_INICIAL);
  const [filtros, setFiltros] = useState(FILTROS_PADRAO);
  const [filtrosAberto, setFiltrosAberto] = useState(false);
  const [detalheId, setDetalheId] = useState(null);
  const [confirmacao, setConfirmacao] = useState(null);
  const [confirmando, setConfirmando] = useState(false);
  const [erroConfirmacao, setErroConfirmacao] = useState(null);
  const [conflitos, setConflitos] = useState({});
  const [aviso, setAviso] = useState("");
  const requisicaoAnalise = useRef(null);

  const carregarDados = useCallback(async (refresh = false, catalogos) => {
    if (carregandoAuth || !token) return;

    requisicaoAtual.current?.abort();
    const controlador = new AbortController();
    requisicaoAtual.current = controlador;
    const { signal } = controlador;
    setAtualizando(refresh);
    setFalha(null);

    try {
      const [itens, medicos, especialidades] = await Promise.all([
        buscarSolicitacoesAgendamento(signal),
        catalogos?.medicos ?? api.get("/medicos", { signal }).then(({ data }) => data),
        catalogos?.especialidades ?? api.get("/especialidades", { signal }).then(({ data }) => data),
      ]);
      if (signal.aborted) return;
      if (![medicos, especialidades].every(Array.isArray)) {
        throw new Error("Resposta inesperada do servidor.");
      }

      const catalogoMedicos = catalogos?.medicos ?? medicos.map((medico) => ({
        id: String(medico.id),
        nome: medico.nome,
        especialidadeId: medico.especialidade_id == null ? null : String(medico.especialidade_id),
      })).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
      const medicosPorId = new Map(catalogoMedicos.map((medico) => [medico.id, medico]));

      setDados({
        token,
        solicitacoes: itens.map((item) => adaptarSolicitacao(item, medicosPorId)),
        medicos: catalogoMedicos,
        especialidades,
      });
      setAgora(calendarioDaClinica(new Date()));
    } catch (error) {
      if (signal.aborted) return;
      const status = error.response?.status;
      if (status === 401 || status === 403) setDados(null);
      setFalha({ token, mensagem: error.response?.data?.erro || "Tente novamente em instantes." });
    } finally {
      if (!signal.aborted) {
        setAtualizando(false);
        requisicaoAtual.current = null;
        controlador.abort();
      }
    }
  }, [carregandoAuth, token]);

  useFocusEffect(useCallback(() => {
    if (carregandoAuth || !token) return;
    setAgora(calendarioDaClinica(new Date()));
    carregarDados();
    const intervalo = setInterval(() => setAgora(calendarioDaClinica(new Date())), 30000);
    return () => {
      clearInterval(intervalo);
      requisicaoAtual.current?.abort();
    };
  }, [carregandoAuth, token, carregarDados]));

  useEffect(() => {
    setDetalheId(null);
    setConfirmacao(null);
    setConfirmando(false);
    setErroConfirmacao(null);
    setConflitos({});
    setAviso("");
    return () => {
      requisicaoAnalise.current?.abort();
      requisicaoAnalise.current = null;
    };
  }, [token]);

  useEffect(() => {
    if (!aviso) return;
    const temporizador = setTimeout(() => setAviso(""), 2600);
    return () => clearTimeout(temporizador);
  }, [aviso]);

  const dadosAtuais = !carregandoAuth && token && dados?.token === token ? dados : null;
  const solicitacoes = dadosAtuais?.solicitacoes ?? LISTA_VAZIA;
  const erroApi = falha && falha.token === token ? falha.mensagem : "";
  const erro = carregandoAuth ? "" : token ? erroApi : "Faça login para visualizar as solicitações.";
  const carregando = carregandoAuth || (!dadosAtuais && !erro);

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
    limite7.setUTCDate(limite7.getUTCDate() - 6);
    const limite30 = new Date(hoje);
    limite30.setUTCDate(limite30.getUTCDate() - 29);
    const limite = { hoje, "7dias": limite7, "30dias": limite30 }[filtros.periodo];
    const ordenar = filtros.ordem === "padrao" ? ordenarPorStatus : ORDENADORES[filtros.ordem];

    return solicitacoes
      .filter((s) => {
        if (statusFiltro !== "todas" && s.status !== statusFiltro) return false;
        if (filtros.tipo !== "todos" && s.tipo !== filtros.tipo) return false;
        if (filtros.especialidade !== "todas" && s.especialidadeId !== filtros.especialidade) return false;
        if (filtros.medico !== "todos" && s.medicoId !== filtros.medico) return false;

        if (limite && (!s.enviadoEm || s.enviadoEm < limite)) return false;

        if (termo && !normalizar(`${s.paciente} ${s.medico}`).includes(termo)) return false;
        return true;
      })
      .sort((a, b) => ordenar(a, b, agora));
  }, [solicitacoes, agora, busca, statusFiltro, filtros]);

  const filtrosAtivos = Object.keys(FILTROS_PADRAO).filter((k) => filtros[k] !== FILTROS_PADRAO[k]).length;

  const haFiltros =
    busca.trim() !== "" ||
    statusFiltro !== "todas" ||
    filtrosAtivos > 0;

  const apenasStatusPendente =
    statusFiltro === "pendente" &&
    busca.trim() === "" &&
    filtrosAtivos === 0;

  const limparTudo = () => {
    setBusca("");
    setStatusFiltro("todas");
    setFiltros(FILTROS_PADRAO);
  };

  const alternarStatus = (chave) => setStatusFiltro((atual) => (atual === chave ? "todas" : chave));

  const voltar = () => {
    if (navigation?.canGoBack?.()) navigation.goBack();
  };

  const solicitacaoDetalhe = solicitacoes.find((s) => s.id === detalheId);
  const administrador = !!dadosAtuais && usuario?.tipo === "admin";
  const impedimentoAprovacao = impedimentoDaAprovacao(solicitacaoDetalhe, agora);
  const recusando = confirmacao?.acao === "recusar";
  const impedimentoConfirmacao = recusando ? impedimentoDaAnalise(solicitacaoDetalhe) : impedimentoAprovacao;
  const conflitoDetalhe = solicitacaoDetalhe?.status === "pendente" ? conflitos[detalheId] : null;

  const abrirConfirmacao = (acao) => {
    if (!administrador || requisicaoAnalise.current || impedimentoDaAnalise(solicitacaoDetalhe)) return;
    if (acao === "aprovar") {
      const momento = calendarioDaClinica(new Date());
      setAgora(momento);
      if (impedimentoDaAprovacao(solicitacaoDetalhe, momento)) return;
    }
    setErroConfirmacao(null);
    setConfirmacao({ acao, solicitacao: solicitacaoDetalhe, motivoRecusa: "" });
  };

  const alterarMotivoRecusa = (motivoRecusa) => {
    setConfirmacao((atual) => atual?.acao === "recusar" ? { ...atual, motivoRecusa } : atual);
    setErroConfirmacao((atual) => atual?.bloqueia ? atual : null);
  };

  const fecharConfirmacao = () => {
    if (!requisicaoAnalise.current) setConfirmacao(null);
  };

  const atualizarSolicitacoes = () => carregarDados(false, dadosAtuais);

  const confirmarAnalise = async () => {
    if (!administrador || !confirmacao || requisicaoAnalise.current || erroConfirmacao?.bloqueia) return;
    if (impedimentoDaAnalise(solicitacaoDetalhe)) return;
    const motivoRecusa = confirmacao.motivoRecusa.trim();
    if (recusando) {
      if (!motivoRecusa) return;
    } else {
      const momento = calendarioDaClinica(new Date());
      setAgora(momento);
      if (impedimentoDaAprovacao(solicitacaoDetalhe, momento)) return;
    }

    const { id, tipo, novaData } = solicitacaoDetalhe;
    const resultado = recusando ? "recusada" : "aprovada";
    const controlador = new AbortController();
    requisicaoAnalise.current = controlador;
    const { signal } = controlador;
    setConfirmando(true);
    setErroConfirmacao(null);
    setAviso("");

    try {
      const data = recusando
        ? await recusarSolicitacaoAgendamento(id, motivoRecusa, signal)
        : await aprovarSolicitacaoAgendamento(id, signal);
      if (signal.aborted) return;

      const alteracoes = recusando
        ? { motivoRecusa }
        : {
            statusAgendamento: tipo === "cancelamento" ? "cancelado" : "agendado",
            dataAtual: tipo === "reagendamento" ? novaData : solicitacaoDetalhe.dataAtual,
          };
      setDados((atuais) => atuais?.token === token ? {
        ...atuais,
        solicitacoes: atuais.solicitacoes.map((item) => item.id === id ? {
          ...item,
          ...alteracoes,
          status: resultado,
          sincronizandoAnalise: true,
        } : item),
      } : atuais);
      setConflitos((atuais) => ({ ...atuais, [id]: null }));
      setConfirmacao(null);
      setAviso(data?.mensagem || `Solicitação ${resultado} com sucesso.`);
      await atualizarSolicitacoes();
    } catch (error) {
      if (signal.aborted) return;
      const status = error.response?.status;
      const acao = recusando ? "recusa" : "aprovação";
      const mensagem = error.response?.data?.erro || `Não foi possível confirmar a ${acao}. Confira o status e tente novamente.`;

      if (!recusando && tipo === "reagendamento" && status === 409 && mensagem === ERRO_HORARIO_INDISPONIVEL) {
        setConflitos((atuais) => ({ ...atuais, [id]: mensagem }));
        setConfirmacao(null);
        return;
      }

      const agendaAlterada = !recusando && status === 409 && mensagem === "Os dados da agenda foram alterados. Tente novamente.";
      const erroDeValidacaoDaRecusa = recusando && status === 400;
      setErroConfirmacao({
        mensagem,
        bloqueia: [400, 401, 403, 404, 409].includes(status) && !agendaAlterada && !erroDeValidacaoDaRecusa,
      });
      if (!status || status >= 500 || ([400, 404, 409].includes(status) && !erroDeValidacaoDaRecusa)) {
        await atualizarSolicitacoes();
      }
    } finally {
      if (requisicaoAnalise.current === controlador) {
        requisicaoAnalise.current = null;
        setConfirmando(false);
      }
    }
  };

  let subtitulo = "Carregando solicitações…";
  if (dadosAtuais) {
    subtitulo = contadores.pendente === 0
      ? "Nenhuma solicitação aguardando análise"
      : `${contadores.pendente} ${contadores.pendente === 1 ? "solicitação aguardando" : "solicitações aguardando"} análise`;
  } else if (erro) {
    subtitulo = "Listagem indisponível";
  }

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
        refreshControl={Platform.OS !== "web" && !!token && (
          <RefreshControl
            refreshing={atualizando}
            onRefresh={() => carregarDados(true)}
            colors={[cores.primaria]}
            tintColor={cores.primaria}
          />
        )}
      >
        <View style={styles.limitador}>
          {/* Resumo clicável */}
          <View style={styles.resumoLinha}>
            {["pendente", "aprovada", "recusada"].map((chave) => (
              <CartaoResumo
                key={chave}
                chave={chave}
                quantidade={dadosAtuais ? contadores[chave] : null}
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
          {carregando && !atualizando && (
            <View style={styles.vazio} accessibilityLiveRegion="polite">
              <ActivityIndicator color={cores.primaria} accessibilityLabel="Carregando solicitações" />
            </View>
          )}

          {!!erro && (
            <EstadoVazio
              variante="erro"
              mensagem={erro}
              onTentarNovamente={token ? () => carregarDados() : undefined}
            />
          )}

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

          {lista.length > 0 && (
            <View style={styles.lista}>
              {lista.map((solicitacao) => (
                <CartaoSolicitacao
                  key={solicitacao.id}
                  solicitacao={solicitacao}
                  agora={agora}
                  onAbrir={setDetalheId}
                  indisponivel={solicitacao.status === "pendente" && !!conflitos[solicitacao.id]}
                />
              ))}
            </View>
          )}
          {dadosAtuais && !erro && lista.length === 0 && (
            <EstadoVazio variante={varianteVazia} onLimpar={limparTudo} />
          )}
        </View>
      </ScrollView>

      <ModalFiltros
        visivel={filtrosAberto}
        valores={filtros}
        especialidades={dadosAtuais?.especialidades ?? LISTA_VAZIA}
        medicos={dadosAtuais?.medicos ?? LISTA_VAZIA}
        onFechar={() => setFiltrosAberto(false)}
        onAplicar={(novos) => {
          setFiltros(novos);
          setFiltrosAberto(false);
        }}
      />

      {!!aviso && !solicitacaoDetalhe && <Aviso mensagem={aviso} />}
      <ModalDetalhes
        visivel={detalheId !== null || !!confirmacao}
        solicitacao={solicitacaoDetalhe ?? confirmacao?.solicitacao}
        agora={agora}
        onFechar={confirmacao ? fecharConfirmacao : () => setDetalheId(null)}
        onAprovar={administrador ? () => abrirConfirmacao("aprovar") : undefined}
        onRecusar={administrador ? () => abrirConfirmacao("recusar") : undefined}
        impedimento={impedimentoAprovacao}
        conflito={conflitoDetalhe}
        aviso={aviso}
        erroSincronizacao={erro}
        onSincronizar={atualizarSolicitacoes}
        confirmacao={confirmacao && (
          <ModalConfirmacao
            solicitacao={confirmacao.solicitacao}
            acao={confirmacao.acao}
            motivoRecusa={confirmacao.motivoRecusa}
            onAlterarMotivo={alterarMotivoRecusa}
            confirmando={confirmando}
            impedimento={impedimentoConfirmacao || (erroConfirmacao?.bloqueia ? erroConfirmacao.mensagem : "")}
            erro={erroConfirmacao?.mensagem}
            onConfirmar={confirmarAnalise}
            onFechar={fecharConfirmacao}
          />
        )}
      />
    </SafeAreaView>
  );
}
