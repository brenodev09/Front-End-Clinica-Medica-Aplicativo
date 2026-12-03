
import { StyleSheet, Platform } from "react-native";

const C = {
  brand: "#2B5443",
  brandDark: "#2B5443",
  brandLight: "#E3EEE6",
  background: "#EFF0EE",
  white: "#FFFFFF",
  title: "#1D3329",
  text: "#4F6158",
  muted: "#93A399",
  border: "#DCE2DD",
};

const shadow = Platform.select({
  ios: {
    shadowColor: "#1F3F32",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
  },
  android: {
    elevation: 3,
  },
  web: {
    boxShadow: "0px 5px 18px rgba(31, 63, 50, 0.06)",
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

  topoVerde: {
    backgroundColor: C.brand,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 14,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 12,
  },

  botaoVoltar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#E8ECE8",
    alignItems: "center",
    justifyContent: "center",
  },

  headerCentro: {
    flex: 1,
  },

  headerTitulo: {
    fontSize: 19,
    fontWeight: "800",
    color: "#E3EEE6",
    letterSpacing: -0.4,
  },

  headerSubtitulo: {
    fontSize: 12,
    color: "#A8D5BE",
    marginTop: 4,
  },

  headerIcone: {
    width: 43,
    height: 43,
    backgroundColor: "#3E8465",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  // ========================================
  // INDICADOR DE ETAPAS
  // ========================================

  etapasContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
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
    color: "#FBE3B8",
    letterSpacing: 1.1,
  },

  etapasDescricao: {
    fontSize: 11,
    color: "#A8D5BE",
  },

  etapasBarras: {
    flexDirection: "row",
    gap: 7,
  },

  etapasBarraAtiva: {
    flex: 1,
    height: 5,
    borderRadius: 10,
    backgroundColor: "#D4A56A",
  },

  etapasBarraInativa: {
    flex: 1,
    height: 5,
    borderRadius: 10,
    backgroundColor: "#3E8465",
  },

  // ========================================
  // CARD DO MÉDICO - ETAPA 1
  // ========================================

  cardMedico: {
    height: 180,
    backgroundColor: C.brand,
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
    backgroundColor: "rgba(62, 132, 101, 0.35)",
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
    color: '#FBE3B8',
    flexShrink: 1,
  },

  nomeMedico: {
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.7,
    lineHeight: 27,
    color: '#FBE3B8',
    marginTop: 14,
  },

  crmContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 8,
  },

  crmTexto: {
    color: "#E3EEE6",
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
    color: "#E3EEE6",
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
    backgroundColor: "#E3EEE6",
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
    backgroundColor: C.brandLight,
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
    borderColor: "#E8ECE8",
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
    backgroundColor: C.brand,
    borderColor: C.brand,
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
    backgroundColor: "#C9D4CC",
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
    borderColor: "#E8ECE8",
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
    borderColor: "#E3EEE6",
  },

  periodoTexto: {
    fontSize: 11,
    fontWeight: "600",
    color: C.muted,
  },

  periodoTextoAtivo: {
    color: C.brand,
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
    color: C.brand,
    backgroundColor: C.brandLight,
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
    borderColor: "#DCE2DD",
    backgroundColor: C.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  horarioSelecionado: {
    backgroundColor: C.brand,
    borderColor: C.brand,
  },

  horarioOcupado: {
    backgroundColor: "#EFF0EE",
    borderColor: "#E8ECE8",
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
    color: "#C9D4CC",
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
    borderColor: "#C9D4CC",
  },

  legendaSelecionado: {
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: C.brand,
  },

  legendaOcupado: {
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: "#DCE2DD",
  },

  legendaTexto: {
    fontSize: 10,
    color: C.muted,
  },

  // ========================================
  // MOTIVO DA CONSULTA
  // ========================================

  tagOpcional: {
    backgroundColor: C.brandLight,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
  },

  tagOpcionalTexto: {
    fontSize: 11,
    fontWeight: "600",
    color: C.brand,
  },

  motivoContainer: {
    backgroundColor: C.white,
    borderRadius: 22,
    padding: 17,
    borderWidth: 1,
    borderColor: "#E8ECE8",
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
    color: "#A9B6AE",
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
    backgroundColor: C.brandLight,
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
    backgroundColor: C.brandLight,
    borderRadius: 23,
    paddingHorizontal: 21,
    paddingVertical: 24,
    overflow: "hidden",
    alignItems: "flex-start",
    gap: 9,
  },

  confirmacaoDestaqueCirculo: {
    position: "absolute",
    backgroundColor: "#E3EEE6",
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
    backgroundColor: C.brandLight,
    borderRadius: 10,
  },

  confirmacaoEditarTexto: {
    color: C.brand,
    fontSize: 12,
    fontWeight: "700",
  },

  // Cartão principal
  confirmacaoCartao: {
    padding: 17,
    backgroundColor: C.white,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E8ECE8",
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
    backgroundColor: C.brandLight,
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
    color: C.brand,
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
    backgroundColor: C.brandLight,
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
    borderColor: "#E8ECE8",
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
    backgroundColor: C.brandLight,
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
    backgroundColor: "#EEF4F0",
    borderRadius: 16,
    padding: 14,
    alignItems: "flex-start",
  },

  confirmacaoAvisoTexto: {
    flex: 1,
    color: "#6B7D73",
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
    backgroundColor: C.brandLight,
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
    borderColor: "#BFDCCB",
    backgroundColor: "#EEF4F0",
  },

  confirmacaoMensagemTexto: {
    flex: 1,
    fontSize: 12,
    color: C.brandDark,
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
    backgroundColor: C.brandLight,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },

  footerDataTexto: {
    color: C.brand,
    fontSize: 12,
    fontWeight: "700",
  },

  botaoContinuar: {
    height: 52,
    backgroundColor: C.brand,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  botaoContinuarDesativado: {
    backgroundColor: "#C9D4CC",
  },

  botaoContinuarTexto: {
    color: '#FBE3B8',
    fontSize: 15,
    fontWeight: "800",
  },



  // ========================================
  // MODAL DE AGENDAMENTO CONCLUÍDO
  // ========================================

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(20, 40, 32, 0.60)",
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
    backgroundColor: "#E3EEE6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  modalTitulo: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1D3329",
    textAlign: "center",
    letterSpacing: -0.5,
    marginBottom: 10,
  },

  modalDescricao: {
    fontSize: 13,
    color: "#93A399",
    lineHeight: 21,
    textAlign: "center",
    marginBottom: 22,
  },

  modalResumo: {
    width: "100%",
    backgroundColor: "#EFF0EE",
    borderRadius: 17,
    padding: 17,
    alignItems: "center",
    gap: 7,
    marginBottom: 24,
  },

  modalResumoTexto: {
    fontSize: 15,
    fontWeight: "800",
    color: "#1D3329",
    textAlign: "center",
  },

  modalResumoData: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4F6158",
    textAlign: "center",
    textTransform: "capitalize",
  },

  modalProtocolo: {
    fontSize: 11,
    color: "#93A399",
    marginTop: 5,
  },

  modalBotao: {
    width: "100%",
    height: 53,
    borderRadius: 15,
    backgroundColor: "#2B5443",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  modalBotaoTexto: {
    fontSize: 15,
    fontWeight: "800",
    color: '#FBE3B8',
  },

});
