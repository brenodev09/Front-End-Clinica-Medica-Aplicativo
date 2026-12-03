import { StyleSheet } from "react-native";

/* ------------------------------------------------------------------ */
/* Paleta                                                              */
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

  overlay: "rgba(20, 40, 32, 0.45)",
};

/* ------------------------------------------------------------------ */
/* Tokens de layout                                                    */
/* ------------------------------------------------------------------ */
const ESPACO = 20; // margem lateral padrão da tela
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
    paddingBottom: 40,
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
  botaoAtualizar: {
    marginLeft: 8,
    marginRight: 0,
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

  /* ------------------------------ Lista ----------------------------- */
  lista: {
    paddingHorizontal: ESPACO,
    gap: 14,
  },

  /* ------------------------------ Card ------------------------------ */
  card: {
    backgroundColor: cores.superficie,
    borderRadius: 22,
    padding: 18,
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
    gap: 7,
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
  identificador: {
    fontSize: 12,
    color: cores.textoSuave,
    fontWeight: "600",
    marginTop: 8,
    letterSpacing: 0.3,
  },

  medicoLinha: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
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
  medicoInfo: {
    flex: 1,
  },
  medicoNome: {
    fontSize: 16,
    fontWeight: "700",
    color: cores.texto,
  },
  medicoEspecialidade: {
    fontSize: 13.5,
    color: cores.textoSecundario,
    marginTop: 2,
  },

  /* -------------- Comparação original → solicitada ------------------ */
  comparacao: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  blocoData: {
    flex: 1,
    backgroundColor: cores.fundo,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  blocoDataDestaque: {
    backgroundColor: cores.primariaSuave,
    borderColor: "#E3EEE6",
  },
  blocoDataRotulo: {
    fontSize: 12,
    fontWeight: "600",
    color: cores.textoSuave,
  },
  blocoDataRotuloDestaque: {
    color: cores.primaria,
  },
  blocoDataValor: {
    fontSize: 16,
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
    fontSize: 13,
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

  /* ------------- Horário registrado na consulta ------------------- */
  consultaBloco: {
    marginTop: 16,
    gap: 8,
  },
  consultaLinha: {
    flexDirection: "row",
    gap: 10,
  },
  consultaItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: cores.fundo,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingVertical: 11,
    paddingHorizontal: 12,
    gap: 9,
  },
  consultaTexto: {
    fontSize: 14,
    fontWeight: "700",
    color: cores.texto,
    flexShrink: 1,
  },

  cardRodape: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
  },
  enviadoTexto: {
    flex: 1,
    fontSize: 12.5,
    color: cores.textoSuave,
    fontWeight: "500",
    marginRight: 10,
  },
  botaoDetalhes: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingLeft: 16,
    paddingRight: 10,
    height: 38,
    borderRadius: 19,
    backgroundColor: cores.primariaSuave,
  },
  botaoDetalhesTexto: {
    fontSize: 13.5,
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

  /* ----------------------- Modal de detalhes ------------------------ */
  detalheTopo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  detalheId: {
    fontSize: 12.5,
    fontWeight: "600",
    color: cores.textoSuave,
    marginTop: 8,
    letterSpacing: 0.3,
  },

  mensagemStatus: {
    flexDirection: "row",
    borderRadius: 18,
    padding: 14,
    marginTop: 16,
    gap: 12,
  },
  mensagemStatusIcone: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  mensagemStatusConteudo: {
    flex: 1,
  },
  mensagemStatusTitulo: {
    fontSize: 14.5,
    fontWeight: "800",
  },
  mensagemStatusTexto: {
    fontSize: 13.5,
    lineHeight: 20,
    color: cores.textoSecundario,
    marginTop: 3,
  },

  secao: {
    marginTop: 24,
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
  caixaRotulo: {
    fontSize: 12.5,
    fontWeight: "700",
    color: cores.textoSuave,
    marginBottom: 6,
  },
  infoSeparador: {
    height: 1,
    backgroundColor: cores.borda,
    marginVertical: 14,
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
    color: cores.textoSecundario,
    marginTop: 2,
  },

  /* ------------------------- Modal de filtros ----------------------- */
  grupoOpcoes: {
    marginBottom: 8,
  },
  grupoTitulo: {
    fontSize: 15,
    fontWeight: "800",
    color: cores.texto,
    marginBottom: 12,
    marginTop: 4,
  },
  opcao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
    marginBottom: 10,
  },
  opcaoAtiva: {
    borderColor: cores.primaria,
    backgroundColor: cores.primariaSuave,
  },
  opcaoEsquerda: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  opcaoTexto: {
    fontSize: 14.5,
    fontWeight: "600",
    color: cores.textoSecundario,
  },
  opcaoTextoAtivo: {
    color: cores.texto,
    fontWeight: "700",
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: cores.bordaForte,
    alignItems: "center",
    justifyContent: "center",
  },
  radioAtivo: {
    borderColor: cores.primaria,
    backgroundColor: cores.primaria,
  },
});

export default styles;
