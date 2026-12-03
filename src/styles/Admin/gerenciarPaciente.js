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

  verde: "#2F6B50",
  verdeSuave: "#E3EEE6",
  verdeTexto: "#2B5443",

  cinza: "#93A399",
  cinzaSuave: "#EFF0EE",
  cinzaTexto: "#4F6158",
};

/* ------------------------------------------------------------------ */
/* Tokens de layout                                                    */
/* ------------------------------------------------------------------ */
const ESPACO = 20; // margem lateral padrão
const LARGURA_MAXIMA = 720; // evita que a tela estique demais no web/tablet

const sombraSuave = {
  shadowColor: "#1D3329",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.05,
  shadowRadius: 10,
  elevation: 1,
};

const styles = StyleSheet.create({
  /* ------------------------------ Base ------------------------------ */
  safe: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  limitador: {
    width: "100%",
    maxWidth: LARGURA_MAXIMA,
    alignSelf: "center",
  },
  pressionado: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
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
    ...sombraSuave,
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

  /* ------------------------------ Lista ----------------------------- */
  listaConteudo: {
    width: "100%",
    maxWidth: LARGURA_MAXIMA,
    alignSelf: "center",
    paddingHorizontal: ESPACO,
    paddingBottom: 40,
  },
  separador: {
    height: 12,
  },

  /* ----------------------------- Indicadores ------------------------ */
  indicadores: {
    flexDirection: "row",
    gap: 12,
  },
  indicador: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: cores.superficie,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 14,
    ...sombraSuave,
  },
  indicadorIcone: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
  },
  indicadorNumero: {
    fontSize: 24,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.5,
  },
  indicadorRotulo: {
    fontSize: 12.5,
    fontWeight: "600",
    color: cores.textoSecundario,
    marginTop: 1,
  },

  /* ------------------------------- Busca ---------------------------- */
  buscaCampo: {
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    marginTop: 16,
    backgroundColor: cores.superficie,
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: cores.borda,
  },
  buscaCampoFocado: {
    borderColor: cores.primaria,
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

  /* ------------------------------ Filtros --------------------------- */
  filtros: {
    flexDirection: "row",
    marginTop: 14,
    padding: 4,
    gap: 4,
    backgroundColor: cores.superficie,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  filtro: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  filtroAtivo: {
    backgroundColor: cores.primaria,
  },
  filtroTexto: {
    fontSize: 14,
    fontWeight: "600",
    color: cores.textoSecundario,
  },
  filtroTextoAtivo: {
    color: '#FBE3B8',
    fontWeight: "700",
  },

  /* ----------------------- Cabeçalho da listagem -------------------- */
  listaCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 26,
    marginBottom: 14,
    gap: 12,
  },
  listaTitulo: {
    flexShrink: 1,
    fontSize: 18,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.3,
  },
  listaContagem: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: cores.primariaSuave,
  },
  listaContagemTexto: {
    fontSize: 12.5,
    fontWeight: "700",
    color: cores.primariaEscura,
  },

  /* ------------------------- Card de paciente ----------------------- */
  card: {
    backgroundColor: cores.superficie,
    borderRadius: 20,
    padding: 16,
    ...sombraSuave,
  },
  cardTopo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: cores.primariaSuave,
  },
  avatarIniciais: {
    alignItems: "center",
    justifyContent: "center",
  },
  avatarTexto: {
    fontSize: 16,
    fontWeight: "800",
    color: cores.primaria,
  },
  cardInfo: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.2,
  },
  email: {
    fontSize: 13,
    color: cores.textoSecundario,
    marginTop: 2,
  },
  selo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  seloPonto: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  seloTexto: {
    fontSize: 12,
    fontWeight: "700",
  },
  cardRodape: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
  },
  consultas: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  consultasTexto: {
    fontSize: 13.5,
    fontWeight: "600",
    color: cores.textoSecundario,
  },
  botaoPerfil: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: cores.primariaSuave,
  },
  botaoPerfilTexto: {
    fontSize: 13.5,
    fontWeight: "700",
    color: cores.primaria,
  },

  /* --------------------------- Estado vazio ------------------------- */
  vazio: {
    alignItems: "center",
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 12,
  },
  vazioIcone: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  vazioTitulo: {
    fontSize: 17,
    fontWeight: "800",
    color: cores.texto,
    textAlign: "center",
  },
  vazioTexto: {
    fontSize: 14,
    lineHeight: 21,
    color: cores.textoSecundario,
    textAlign: "center",
    marginTop: 8,
  },
  vazioBotao: {
    marginTop: 20,
    minHeight: 46,
    paddingHorizontal: 22,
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
});

export default styles;