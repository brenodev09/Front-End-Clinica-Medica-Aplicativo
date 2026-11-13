
import { StyleSheet, Platform } from "react-native";

const C = {
  blue: "#2563EB",
  blueDark: "#1D4ED8",
  blueLight: "#EAF1FF",
  background: "#F5F7FC",
  white: "#FFFFFF",
  title: "#18243B",
  text: "#42516B",
  muted: "#8795AC",
  border: "#E7EDF5",
};

const shadow = Platform.select({
  ios: {
    shadowColor: "#203864",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
  },
  android: {
    elevation: 3,
  },
  web: {
    boxShadow: "0px 5px 18px rgba(32, 56, 100, 0.06)",
  },
  default: {},
});

export default StyleSheet.create({
  // ========================================
  // ESTRUTURA GERAL
  // ========================================

  container: {
    flex: 1,
    backgroundColor: C.background,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 28,
    gap: 25,
  },

  // ========================================
  // CABEÇALHO
  // ========================================

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 18,
    gap: 12,
  },

  botaoVoltar: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: C.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: C.border,
  },

  headerCentro: {
    flex: 1,
  },

  headerTitulo: {
    fontSize: 19,
    fontWeight: "800",
    color: C.title,
    letterSpacing: -0.4,
  },

  headerSubtitulo: {
    fontSize: 12,
    color: C.muted,
    marginTop: 4,
  },

  headerIcone: {
    width: 43,
    height: 43,
    backgroundColor: C.blueLight,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  // ========================================
  // INDICADOR DE ETAPAS
  // ========================================

  etapasContainer: {
    paddingHorizontal: 20,
    paddingBottom: 17,
    gap: 10,
  },

  etapasCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  etapasLegenda: {
    fontSize: 10,
    fontWeight: "800",
    color: C.blue,
    letterSpacing: 1.1,
  },

  etapasDescricao: {
    fontSize: 11,
    color: C.muted,
  },

  etapasBarras: {
    flexDirection: "row",
    gap: 7,
  },

  etapasBarraAtiva: {
    flex: 1,
    height: 5,
    borderRadius: 10,
    backgroundColor: C.blue,
  },

  etapasBarraInativa: {
    flex: 1,
    height: 5,
    borderRadius: 10,
    backgroundColor: "#DEE7F4",
  },

  // ========================================
  // CARD DO MÉDICO - ETAPA 1
  // ========================================

  cardMedico: {
    height: 180,
    backgroundColor: C.blue,
    borderRadius: 24,
    overflow: "hidden",
    position: "relative",
    ...shadow,
  },

  decoracaoCard: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "#3B76F2",
    right: -90,
    top: -65,
  },

  cardMedicoConteudo: {
    flex: 1,
    flexDirection: "row",
    paddingLeft: 19,
    paddingTop: 19,
  },

  informacoesMedico: {
    flex: 1,
    zIndex: 2,
    paddingBottom: 17,
  },

  tagEspecialidade: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 6,
    maxWidth: "100%",
  },

  tagEspecialidadeTexto: {
    fontSize: 10,
    fontWeight: "600",
    color: C.white,
    flexShrink: 1,
  },

  nomeMedico: {
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.7,
    lineHeight: 27,
    color: C.white,
    marginTop: 14,
  },

  crmContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 8,
  },

  crmTexto: {
    color: "#DCE9FF",
    fontSize: 11,
    fontWeight: "500",
  },

  tagAgendamento: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: "auto",
  },

  tagAgendamentoTexto: {
    fontSize: 10,
    color: "#E5EDFF",
  },

  fotoContainer: {
    width: "39%",
    height: "100%",
    alignSelf: "flex-end",
    justifyContent: "flex-end",
    marginLeft: 4,
    overflow: "hidden",
    borderTopLeftRadius: 25,
  },

  fotoMedico: {
    width: "100%",
    height: "100%",
  },

  fotoFallback: {
    width: "100%",
    height: "95%",
    backgroundColor: "#DBEAFE",
    borderTopLeftRadius: 55,
    alignItems: "center",
    justifyContent: "center",
  },

  // ========================================
  // TÍTULOS DAS SEÇÕES
  // ========================================

  secao: {
    gap: 13,
  },

  tituloSecaoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  tituloSecaoEsquerda: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  iconeTitulo: {
    width: 35,
    height: 35,
    backgroundColor: C.blueLight,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  tituloSecao: {
    fontSize: 18,
    fontWeight: "800",
    color: C.title,
    letterSpacing: -0.3,
  },

  // ========================================
  // CALENDÁRIO
  // ========================================

  calendarioContainer: {
    backgroundColor: C.white,
    borderRadius: 22,
    paddingVertical: 17,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#EDF1F7",
    ...shadow,
  },

  mesCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
    paddingHorizontal: 3,
  },

  mesTitulo: {
    fontSize: 16,
    fontWeight: "800",
    color: C.title,
  },

  mesSubtitulo: {
    fontSize: 11,
    color: C.muted,
    marginTop: 4,
  },

  mesNavegacao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  botaoMes: {
    width: 32,
    height: 32,
    backgroundColor: C.background,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  botaoMesDesativado: {
    opacity: 0.5,
  },

  listaDatas: {
    flexDirection: "row",
    gap: 8,
    paddingBottom: 2,
  },

  cardData: {
    width: 53,
    height: 81,
    borderRadius: 15,
    backgroundColor: C.background,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "transparent",
  },

  cardDataSelecionada: {
    backgroundColor: C.blue,
    borderColor: C.blue,
  },

  diaSemana: {
    fontSize: 11,
    color: C.muted,
    fontWeight: "600",
    marginBottom: 7,
  },

  numeroDia: {
    fontSize: 19,
    fontWeight: "800",
    color: C.title,
  },

  textoDataSelecionada: {
    color: C.white,
  },

  indicadorData: {
    width: 4,
    height: 4,
    borderRadius: 3,
    backgroundColor: "#C6D5EC",
    marginTop: 7,
  },

  indicadorDataSelecionada: {
    backgroundColor: C.white,
  },

  // ========================================
  // SELEÇÃO DE HORÁRIOS
  // ========================================

  horariosContainer: {
    backgroundColor: C.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EDF1F7",
    ...shadow,
  },

  horariosDescricao: {
    fontSize: 12,
    color: C.muted,
    marginBottom: 15,
  },

  periodosContainer: {
    flexDirection: "row",
    backgroundColor: C.background,
    borderRadius: 14,
    padding: 4,
    gap: 4,
    marginBottom: 22,
  },

  periodoBotao: {
    flex: 1,
    minWidth: 0,
    height: 41,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  periodoBotaoAtivo: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: "#DDE8FB",
  },

  periodoTexto: {
    fontSize: 11,
    fontWeight: "600",
    color: C.muted,
  },

  periodoTextoAtivo: {
    color: C.blue,
    fontWeight: "800",
  },

  horariosCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  horariosTitulo: {
    fontSize: 14,
    fontWeight: "800",
    color: C.title,
  },

  horariosQuantidade: {
    fontSize: 11,
    color: C.blue,
    backgroundColor: C.blueLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    overflow: "hidden",
    fontWeight: "600",
  },

  gridHorarios: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 11,
  },

  botaoHorario: {
    width: "31%",
    minHeight: 46,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#E2E8F2",
    backgroundColor: C.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  horarioSelecionado: {
    backgroundColor: C.blue,
    borderColor: C.blue,
  },

  horarioOcupado: {
    backgroundColor: "#F4F5F7",
    borderColor: "#F0F1F3",
  },

  horarioTexto: {
    fontSize: 13,
    fontWeight: "600",
    color: C.title,
  },

  horarioTextoSelecionado: {
    color: C.white,
  },

  horarioTextoOcupado: {
    color: "#BCC5D0",
    textDecorationLine: "line-through",
  },

  // ========================================
  // LEGENDA DOS HORÁRIOS
  // ========================================

  legendaContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 15,
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  legendaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  legendaLivre: {
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: "#B8C6DA",
  },

  legendaSelecionado: {
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: C.blue,
  },

  legendaOcupado: {
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: "#D7DCE4",
  },

  legendaTexto: {
    fontSize: 10,
    color: C.muted,
  },

  // ========================================
  // MOTIVO DA CONSULTA
  // ========================================

  tagOpcional: {
    backgroundColor: C.blueLight,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
  },

  tagOpcionalTexto: {
    fontSize: 11,
    fontWeight: "600",
    color: C.blue,
  },

  motivoContainer: {
    backgroundColor: C.white,
    borderRadius: 22,
    padding: 17,
    borderWidth: 1,
    borderColor: "#EDF1F7",
    gap: 13,
    ...shadow,
  },

  motivoDescricao: {
    fontSize: 12,
    color: C.muted,
    lineHeight: 19,
  },

  motivoInput: {
    backgroundColor: C.background,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 13,
    minHeight: 110,
    fontSize: 13,
    color: C.title,
    lineHeight: 20,
  },

  motivoRodape: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  motivoDica: {
    flex: 1,
    fontSize: 10,
    color: "#9AA8BC",
    lineHeight: 15,
  },

  motivoContador: {
    fontSize: 11,
    fontWeight: "600",
    color: C.muted,
  },

  // ========================================
  // RESUMO DA ETAPA 1
  // ========================================

  resumoContainer: {
    backgroundColor: C.white,
    borderRadius: 19,
    padding: 17,
    borderWidth: 1,
    borderColor: C.border,
    gap: 9,
  },

  resumoCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 3,
  },

  resumoIcone: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: C.blueLight,
    alignItems: "center",
    justifyContent: "center",
  },

  resumoTitulo: {
    fontSize: 13,
    fontWeight: "800",
    color: C.title,
  },

  resumoData: {
    fontSize: 14,
    fontWeight: "700",
    color: C.title,
    textTransform: "capitalize",
  },

  resumoHorarioRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  resumoHorario: {
    fontSize: 12,
    color: C.muted,
    fontWeight: "500",
  },

  // ========================================
  // AVISOS
  // ========================================

  avisoContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
    paddingHorizontal: 5,
  },

  avisoTexto: {
    flex: 1,
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
  },

  // ========================================
  // ETAPA 2 - CONFIRMAÇÃO
  // ========================================

  confirmacaoConteudo: {
    gap: 17,
  },

  // Card de destaque
  confirmacaoDestaque: {
    backgroundColor: C.blueLight,
    borderRadius: 23,
    paddingHorizontal: 21,
    paddingVertical: 24,
    overflow: "hidden",
    alignItems: "flex-start",
    gap: 9,
  },

  confirmacaoDestaqueCirculo: {
    position: "absolute",
    backgroundColor: "#DAE6FF",
    width: 150,
    height: 150,
    borderRadius: 75,
    right: -70,
    top: -80,
  },

  confirmacaoDestaqueIcone: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: C.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },

  confirmacaoDestaqueTitulo: {
    color: C.title,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: "800",
    letterSpacing: -0.5,
    maxWidth: "90%",
  },

  confirmacaoDestaqueDescricao: {
    color: C.text,
    fontSize: 12,
    lineHeight: 19,
    maxWidth: "95%",
  },

  // Título e botão editar
  confirmacaoSecaoTitulo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },

  confirmacaoSecaoTexto: {
    fontSize: 17,
    color: C.title,
    fontWeight: "800",
    letterSpacing: -0.3,
  },

  confirmacaoEditarBotao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 8,
    backgroundColor: C.blueLight,
    borderRadius: 10,
  },

  confirmacaoEditarTexto: {
    color: C.blue,
    fontSize: 12,
    fontWeight: "700",
  },

  // Cartão principal
  confirmacaoCartao: {
    padding: 17,
    backgroundColor: C.white,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#EDF1F7",
    gap: 17,
    ...shadow,
  },

  // Médico
  confirmacaoMedico: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  confirmacaoFotoBox: {
    width: 68,
    height: 72,
    backgroundColor: C.blueLight,
    borderRadius: 17,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },

  confirmacaoFoto: {
    width: "100%",
    height: "100%",
  },

  confirmacaoMedicoTextos: {
    flex: 1,
    gap: 5,
  },

  confirmacaoMedicoNome: {
    fontSize: 16,
    fontWeight: "800",
    color: C.title,
  },

  confirmacaoEspecialidadeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  confirmacaoMedicoEspecialidade: {
    fontSize: 12,
    fontWeight: "600",
    color: C.blue,
    flexShrink: 1,
  },

  confirmacaoMedicoCrm: {
    fontSize: 11,
    color: C.muted,
  },

  confirmacaoCheck: {
    alignSelf: "flex-start",
  },

  // Divisor
  confirmacaoDivisor: {
    height: 1,
    backgroundColor: C.border,
  },

  // Linhas de informação
  confirmacaoLinha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  confirmacaoLinhaIcone: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: C.blueLight,
    alignItems: "center",
    justifyContent: "center",
  },

  confirmacaoLinhaTexto: {
    flex: 1,
    gap: 4,
  },

  confirmacaoRotulo: {
    fontSize: 11,
    color: C.muted,
  },

  confirmacaoValor: {
    fontSize: 13,
    fontWeight: "700",
    color: C.title,
    textTransform: "capitalize",
  },

  // Motivo da consulta
  confirmacaoObservacoes: {
    borderWidth: 1,
    borderColor: "#EDF1F7",
    borderRadius: 20,
    backgroundColor: C.white,
    padding: 17,
    gap: 12,
    ...shadow,
  },

  confirmacaoObservacoesTopo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  confirmacaoObservacoesIcone: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: C.blueLight,
    alignItems: "center",
    justifyContent: "center",
  },

  confirmacaoObservacoesTitulo: {
    color: C.title,
    fontWeight: "800",
    fontSize: 13,
  },

  confirmacaoObservacoesTexto: {
    fontSize: 13,
    lineHeight: 21,
    color: C.text,
  },

  confirmacaoObservacoesVazio: {
    fontSize: 13,
    lineHeight: 21,
    color: C.muted,
    fontStyle: "italic",
  },

  // Aviso informativo
  confirmacaoAviso: {
    flexDirection: "row",
    gap: 11,
    backgroundColor: "#EEF5FF",
    borderRadius: 16,
    padding: 14,
    alignItems: "flex-start",
  },

  confirmacaoAvisoTexto: {
    flex: 1,
    color: "#526884",
    fontSize: 11,
    lineHeight: 18,
  },

  // Lembrete
  confirmacaoLembrete: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingHorizontal: 3,
  },

  confirmacaoLembreteTexto: {
    flex: 1,
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
  },

  // Resumo no rodapé
  confirmacaoFooterResumo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginBottom: 14,
  },

  confirmacaoFooterIcone: {
    height: 39,
    width: 39,
    borderRadius: 12,
    backgroundColor: C.blueLight,
    alignItems: "center",
    justifyContent: "center",
  },

  confirmacaoFooterData: {
    fontSize: 15,
    fontWeight: "800",
    color: C.title,
  },

  // Mensagem de confirmação informativa
  confirmacaoMensagem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    padding: 14,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    backgroundColor: "#EFF6FF",
  },

  confirmacaoMensagemTexto: {
    flex: 1,
    fontSize: 12,
    color: C.blueDark,
    lineHeight: 18,
  },

  // ========================================
  // RODAPÉ FIXO - AMBAS AS ETAPAS
  // ========================================

  footer: {
    backgroundColor: C.white,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  footerInformacoes: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  footerLabel: {
    color: C.muted,
    fontSize: 11,
    marginBottom: 3,
  },

  footerHorario: {
    color: C.title,
    fontSize: 20,
    fontWeight: "800",
  },

  footerDataBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: C.blueLight,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },

  footerDataTexto: {
    color: C.blue,
    fontSize: 12,
    fontWeight: "700",
  },

  botaoContinuar: {
    height: 52,
    backgroundColor: C.blue,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  botaoContinuarDesativado: {
    backgroundColor: "#A9BCE1",
  },

  botaoContinuarTexto: {
    color: C.white,
    fontSize: 15,
    fontWeight: "800",
  },



  // ========================================
  // MODAL DE AGENDAMENTO CONCLUÍDO
  // ========================================

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.60)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  modalCard: {
    width: "100%",
    maxWidth: 390,
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 24,
    alignItems: "center",

    ...shadow,
  },

  modalIconeContainer: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  modalTitulo: {
    fontSize: 22,
    fontWeight: "800",
    color: "#18243B",
    textAlign: "center",
    letterSpacing: -0.5,
    marginBottom: 10,
  },

  modalDescricao: {
    fontSize: 13,
    color: "#8795AC",
    lineHeight: 21,
    textAlign: "center",
    marginBottom: 22,
  },

  modalResumo: {
    width: "100%",
    backgroundColor: "#F5F7FC",
    borderRadius: 17,
    padding: 17,
    alignItems: "center",
    gap: 7,
    marginBottom: 24,
  },

  modalResumoTexto: {
    fontSize: 15,
    fontWeight: "800",
    color: "#18243B",
    textAlign: "center",
  },

  modalResumoData: {
    fontSize: 13,
    fontWeight: "600",
    color: "#42516B",
    textAlign: "center",
    textTransform: "capitalize",
  },

  modalProtocolo: {
    fontSize: 11,
    color: "#8795AC",
    marginTop: 5,
  },

  modalBotao: {
    width: "100%",
    height: 53,
    borderRadius: 15,
    backgroundColor: "#2563EB",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  modalBotaoTexto: {
    fontSize: 15,
    fontWeight: "800",
    color: "#FFFFFF",
  },

});
