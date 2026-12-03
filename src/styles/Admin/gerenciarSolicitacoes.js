import { StyleSheet } from "react-native";

/* ------------------------------------------------------------------ */
/* Paleta (a mesma da tela Gerenciar Consultas)                        */
/* ------------------------------------------------------------------ */
export const cores = {
  fundo: "#EFF0EE",
  superficie: "#FFFFFF",

  primaria: "#2B5443",
  primariaEscura: "#2B5443",
  primariaSuave: "#E3EEE6",

  texto: "#1D3329",
  textoSecundario: "#4F6158",
  textoSuave: "#93A399",
  borda: "#DCE2DD",
  bordaForte: "#DCE2DD",

  ambar: "#B8802F",
  ambarSuave: "#F7ECD9",
  ambarTexto: "#B8802F",

  verde: "#2F6B50",
  verdeSuave: "#E3EEE6",
  verdeTexto: "#2B5443",

  vermelho: "#B54A4A",
  vermelhoSuave: "#FCE8E8",
  vermelhoTexto: "#B54A4A",

  cinza: "#6B7D73",
  cinzaSuave: "#EFF0EE",
  cinzaTexto: "#4F6158",

  overlay: "rgba(20, 40, 32, 0.45)",
};

/* ------------------------------------------------------------------ */
/* Tokens de layout                                                    */
/* ------------------------------------------------------------------ */
const ESPACO = 20; // margem lateral padrão
const LARGURA_MAXIMA = 720; // evita que a tela estique demais no web/tablet

const sombraSuave = {
  shadowColor: "#1D3329",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.06,
  shadowRadius: 14,
  elevation: 2,
};

const sombraMinima = {
  shadowColor: "#1D3329",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 6,
  elevation: 1,
};

const styles = StyleSheet.create({
  /* ------------------------------ Base ------------------------------ */
  safe: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  pressionado: {
    opacity: 0.75,
  },
  limitador: {
    width: "100%",
    maxWidth: LARGURA_MAXIMA,
    alignSelf: "center",
  },
  scroll: {
    flex: 1,
  },
  scrollConteudo: {
    paddingBottom: 48,
  },

  /* ----------------------------- Cabeçalho -------------------------- */
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: ESPACO,
    paddingTop: 10,
    paddingBottom: 20,
  },
  botaoVoltar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: cores.superficie,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    ...sombraMinima,
  },
  cabecalhoTextos: {
    flex: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.4,
  },
  subtitulo: {
    fontSize: 13.5,
    lineHeight: 19,
    color: cores.textoSecundario,
    marginTop: 2,
  },

  /* ------------------------ Cards de resumo ------------------------- */
  resumoLinha: {
    flexDirection: "row",
    paddingHorizontal: ESPACO,
    gap: 10,
  },
  resumoCard: {
    flex: 1,
    backgroundColor: cores.superficie,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1.5,
    borderColor: "transparent",
    ...sombraSuave,
  },
  resumoIcone: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  resumoNumero: {
    fontSize: 28,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.6,
  },
  resumoRotulo: {
    fontSize: 12.5,
    fontWeight: "600",
    color: cores.textoSecundario,
    marginTop: 1,
  },

  /* ------------------------- Busca e filtros ------------------------ */
  buscaLinha: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: ESPACO,
    marginTop: 22,
    gap: 10,
  },
  buscaCampo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    backgroundColor: cores.superficie,
    borderRadius: 16,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  buscaInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: cores.texto,
    paddingVertical: 0,
  },
  buscaLimpar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: cores.borda,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoFiltro: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: cores.superficie,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: cores.borda,
  },
  botaoFiltroAtivo: {
    backgroundColor: cores.primariaSuave,
    borderColor: cores.primaria,
  },
  botaoFiltroBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: cores.primaria,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: cores.fundo,
  },
  botaoFiltroBadgeTexto: {
    fontSize: 10,
    fontWeight: "800",
    color: '#FBE3B8',
  },

  /* --------------------------- Chips de status ---------------------- */
  chipsConteudo: {
    paddingHorizontal: ESPACO,
    paddingVertical: 16,
    gap: 8,
  },
  chip: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    alignItems: "center",
    justifyContent: "center",
  },
  chipAtivo: {
    backgroundColor: cores.primaria,
    borderColor: cores.primaria,
  },
  chipTexto: {
    fontSize: 13.5,
    fontWeight: "600",
    color: cores.textoSecundario,
  },
  chipTextoAtivo: {
    color: "#FFFFFF",
  },

  /* ------------------------- Linha de resultados -------------------- */
  resultadosLinha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: ESPACO,
    marginBottom: 12,
  },
  resultadosTexto: {
    fontSize: 13.5,
    fontWeight: "600",
    color: cores.textoSecundario,
  },
  resultadosLimpar: {
    fontSize: 13.5,
    fontWeight: "700",
    color: cores.primaria,
  },

  /* ------------------------------ Lista / Card ---------------------- */
  lista: {
    paddingHorizontal: ESPACO,
    gap: 14,
  },
  card: {
    backgroundColor: cores.superficie,
    borderRadius: 22,
    padding: 16,
    ...sombraSuave,
  },
  cardTopo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tipoTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  tipoTagIcone: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
  },
  tipoTagTexto: {
    fontSize: 14,
    fontWeight: "700",
    color: cores.texto,
  },
  identificador: {
    fontSize: 12.5,
    fontWeight: "700",
    color: cores.textoSuave,
    letterSpacing: 0.3,
    marginTop: 8,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  statusBadgeTexto: {
    fontSize: 12,
    fontWeight: "700",
  },

  pacienteLinha: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarTexto: {
    fontSize: 15,
    fontWeight: "800",
    color: cores.primaria,
  },
  pacienteInfo: {
    flex: 1,
  },
  pacienteNome: {
    fontSize: 16.5,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.2,
  },
  pacienteEnvio: {
    fontSize: 13,
    color: cores.textoSecundario,
    marginTop: 2,
  },

  /* ------------------------ Painel médico + datas ------------------- */
  painel: {
    backgroundColor: cores.fundo,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: 12,
    marginTop: 14,
  },
  painelLinha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  painelTextos: {
    flex: 1,
  },
  painelPrincipal: {
    fontSize: 14.5,
    fontWeight: "700",
    color: cores.texto,
  },
  painelSecundario: {
    fontSize: 13,
    color: cores.textoSecundario,
    marginTop: 1,
  },
  painelConteudo: {
    marginTop: 12,
  },

  /* -------------- Comparação original → solicitado ------------------ */
  comparacao: {
    flexDirection: "row",
    alignItems: "center",
  },
  blocoData: {
    flex: 1,
    backgroundColor: cores.superficie,
    borderRadius: 14,
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  blocoDataDestaque: {
    backgroundColor: cores.primariaSuave,
    borderColor: "#E3EEE6",
  },
  blocoDataIndisponivel: {
    backgroundColor: cores.vermelhoSuave,
    borderColor: "#F0C4C4",
  },
  blocoDataRotulo: {
    fontSize: 12,
    fontWeight: "600",
    color: cores.textoSuave,
  },
  blocoDataRotuloDestaque: {
    color: cores.primaria,
  },
  blocoDataRotuloIndisponivel: {
    color: cores.vermelhoTexto,
  },
  blocoDataValor: {
    fontSize: 15,
    fontWeight: "800",
    color: cores.texto,
    marginTop: 4,
  },
  blocoDataHoraLinha: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    gap: 5,
  },
  blocoDataHora: {
    flexShrink: 1,
    fontSize: 12.5,
    fontWeight: "600",
    color: cores.textoSecundario,
  },
  seta: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: cores.superficie,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: -6,
    zIndex: 1,
    borderWidth: 1,
    borderColor: "#E3EEE6",
    ...sombraMinima,
  },
  setaIndisponivel: {
    borderColor: "#F0C4C4",
  },

  /* ------------- Consulta a cancelar --------------------------------- */
  consultaLinha: {
    flexDirection: "row",
    gap: 10,
  },
  consultaItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: cores.superficie,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingVertical: 11,
    paddingHorizontal: 12,
    gap: 9,
  },
  consultaTexto: {
    flexShrink: 1,
    fontSize: 13.5,
    fontWeight: "700",
    color: cores.texto,
  },

  /* ------------- Alerta de horário indisponível (card) -------------- */
  alertaConflito: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
    paddingHorizontal: 2,
  },
  alertaConflitoTexto: {
    flex: 1,
    fontSize: 13,
    fontWeight: "700",
    color: cores.vermelhoTexto,
  },

  /* ----------------------- Botão do card ----------------------------- */
  botaoCard: {
    height: 48,
    borderRadius: 16,
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  botaoCardPrimario: {
    backgroundColor: cores.primaria,
  },
  botaoCardSuave: {
    backgroundColor: cores.primariaSuave,
  },
  botaoCardTextoPrimario: {
    fontSize: 14.5,
    fontWeight: "700",
    color: '#FBE3B8',
  },
  botaoCardTextoSuave: {
    fontSize: 14.5,
    fontWeight: "700",
    color: cores.primaria,
  },

  /* --------------------------- Estados vazios ----------------------- */
  vazio: {
    alignItems: "center",
    paddingHorizontal: 36,
    paddingTop: 36,
    paddingBottom: 12,
  },
  vazioIcone: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  vazioTitulo: {
    fontSize: 18,
    fontWeight: "800",
    color: cores.texto,
    textAlign: "center",
  },
  vazioTexto: {
    fontSize: 14.5,
    lineHeight: 21,
    color: cores.textoSecundario,
    textAlign: "center",
    marginTop: 8,
  },
  vazioBotao: {
    marginTop: 22,
    height: 46,
    paddingHorizontal: 24,
    borderRadius: 23,
    backgroundColor: cores.primaria,
    alignItems: "center",
    justifyContent: "center",
  },
  vazioBotaoTexto: {
    fontSize: 14.5,
    fontWeight: "700",
    color: '#FBE3B8',
  },

  /* ------------------------------ Aviso ----------------------------- */
  aviso: {
    position: "absolute",
    left: ESPACO,
    right: ESPACO,
    bottom: 28,
    maxWidth: 420,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: cores.texto,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    shadowColor: "#1D3329",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  avisoTexto: {
    fontSize: 14,
    fontWeight: "700",
    color: '#FBE3B8',
  },

  /* ------------------------- Bottom sheet base ---------------------- */
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: cores.overlay,
  },
  overlayToque: {
    ...StyleSheet.absoluteFillObject,
  },
  folha: {
    width: "100%",
    maxWidth: LARGURA_MAXIMA,
    maxHeight: "90%",
    alignSelf: "center",
    backgroundColor: cores.superficie,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: "hidden",
  },
  folhaAlca: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: cores.bordaForte,
    alignSelf: "center",
    marginTop: 10,
  },
  folhaCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: ESPACO,
    paddingTop: 14,
    paddingBottom: 14,
  },
  folhaTitulo: {
    fontSize: 19,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.3,
  },
  folhaFechar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: cores.fundo,
    alignItems: "center",
    justifyContent: "center",
  },
  folhaCorpo: {
    flexShrink: 1,
    flexGrow: 0,
  },
  folhaCorpoConteudo: {
    paddingHorizontal: ESPACO,
    paddingBottom: 20,
  },
  folhaRodape: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: ESPACO,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
    backgroundColor: cores.superficie,
  },

  /* ---------------------------- Botões ------------------------------ */
  botaoPrimario: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: cores.primaria,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoPrimarioTexto: {
    fontSize: 15,
    fontWeight: "700",
    color: '#FBE3B8',
  },
  botaoSecundario: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: cores.fundo,
    borderWidth: 1,
    borderColor: cores.borda,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoSecundarioTexto: {
    fontSize: 15,
    fontWeight: "700",
    color: cores.textoSecundario,
  },
  botaoRodape: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  botaoRodapeTexto: {
    fontSize: 15,
    fontWeight: "700",
  },

  /* ----------------------- Modal de detalhes ------------------------ */
  detalheTopo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  conflitoCaixa: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: cores.vermelhoSuave,
    borderRadius: 18,
    padding: 14,
    marginTop: 16,
  },
  conflitoIcone: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: cores.vermelho,
    alignItems: "center",
    justifyContent: "center",
  },
  conflitoConteudo: {
    flex: 1,
  },
  conflitoTitulo: {
    fontSize: 14.5,
    fontWeight: "800",
    color: cores.vermelhoTexto,
  },
  conflitoTexto: {
    fontSize: 13.5,
    lineHeight: 20,
    color: cores.textoSecundario,
    marginTop: 3,
  },
  secao: {
    marginTop: 22,
  },
  secaoTitulo: {
    fontSize: 15,
    fontWeight: "800",
    color: cores.texto,
    marginBottom: 12,
  },
  caixa: {
    backgroundColor: cores.fundo,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: 14,
  },
  caixaTexto: {
    fontSize: 14.5,
    lineHeight: 22,
    color: cores.textoSecundario,
  },
  analise: {
    borderRadius: 18,
    padding: 14,
  },
  analiseRotulo: {
    fontSize: 12.5,
    fontWeight: "600",
    color: cores.textoSuave,
    marginBottom: 6,
  },
  infoLinha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoIcone: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
  },
  infoTextos: {
    flex: 1,
  },
  infoRotulo: {
    fontSize: 12.5,
    fontWeight: "600",
    color: cores.textoSuave,
  },
  infoValor: {
    fontSize: 14.5,
    fontWeight: "700",
    color: cores.texto,
    marginTop: 1,
  },
  infoValorLink: {
    color: cores.primaria,
  },
  infoSeparador: {
    height: 1,
    backgroundColor: cores.borda,
    marginVertical: 12,
  },

  /* ------------------------- Linha do tempo ------------------------- */
  etapa: {
    flexDirection: "row",
  },
  etapaTrilho: {
    width: 28,
    alignItems: "center",
    marginRight: 12,
  },
  etapaPonto: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  etapaLinha: {
    flex: 1,
    width: 2,
    backgroundColor: cores.bordaForte,
    marginVertical: 4,
    borderRadius: 1,
  },
  etapaTexto: {
    flex: 1,
    paddingBottom: 22,
  },
  etapaTextoUltima: {
    paddingBottom: 0,
  },
  etapaTitulo: {
    fontSize: 14.5,
    fontWeight: "700",
    color: cores.texto,
    marginTop: 3,
  },
  etapaDetalhe: {
    fontSize: 13,
    lineHeight: 18,
    color: cores.textoSecundario,
    marginTop: 2,
  },

  /* ------------------- Modal de confirmação ------------------------- */
  confirmaOverlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: ESPACO,
    backgroundColor: cores.overlay,
  },
  confirmaCard: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: cores.superficie,
    borderRadius: 26,
    padding: 22,
    alignItems: "center",
  },
  confirmaIcone: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  confirmaTitulo: {
    fontSize: 19,
    fontWeight: "800",
    color: cores.texto,
    textAlign: "center",
    letterSpacing: -0.3,
  },
  confirmaTexto: {
    fontSize: 14.5,
    lineHeight: 21,
    color: cores.textoSecundario,
    textAlign: "center",
    marginTop: 8,
  },
  confirmaLista: {
    alignSelf: "stretch",
    backgroundColor: cores.fundo,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: 14,
    marginTop: 18,
    gap: 10,
  },
  confirmaItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  confirmaItemPonto: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
  },
  confirmaItemTexto: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 20,
    color: cores.textoSecundario,
  },
  recusaCampo: {
    alignSelf: "stretch",
    marginTop: 16,
  },
  recusaRotulo: {
    fontSize: 13,
    fontWeight: "700",
    color: cores.texto,
    marginBottom: 8,
  },
  recusaInput: {
    minHeight: 84,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.fundo,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 12,
    fontSize: 14.5,
    color: cores.texto,
  },
  confirmaBotoes: {
    flexDirection: "row",
    alignSelf: "stretch",
    gap: 10,
    marginTop: 22,
  },
  confirmaBotao: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmaBotaoVoltar: {
    backgroundColor: cores.fundo,
    borderWidth: 1,
    borderColor: cores.borda,
  },

  /* ------------------------- Modal de filtros ----------------------- */
  grupo: {
    marginBottom: 20,
  },
  grupoTitulo: {
    fontSize: 15,
    fontWeight: "800",
    color: cores.texto,
    marginBottom: 12,
  },
  opcoes: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  opcaoChip: {
    paddingHorizontal: 14,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
    alignItems: "center",
    justifyContent: "center",
  },
  opcaoChipAtiva: {
    backgroundColor: cores.primariaSuave,
    borderColor: cores.primaria,
  },
  opcaoChipTexto: {
    fontSize: 13.5,
    fontWeight: "600",
    color: cores.textoSecundario,
  },
  opcaoChipTextoAtivo: {
    color: cores.primariaEscura,
    fontWeight: "700",
  },
});

export default styles;