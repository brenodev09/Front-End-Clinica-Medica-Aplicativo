



import { StyleSheet } from "react-native";

/* ------------------------------------------------------------------ */
/* Paleta (a mesma da tela de Gerenciamento de Pacientes)              */
/* ------------------------------------------------------------------ */
export const cores = {
  fundo: "#F3F5F9",
  superficie: "#FFFFFF",

  primaria: "#2563EB",
  primariaEscura: "#1D4ED8",
  primariaSuave: "#EAF1FF",

  texto: "#0F172A",
  textoSecundario: "#475569",
  textoSuave: "#94A3B8",
  borda: "#E6ECF5",

  verde: "#16A34A",
  verdeSuave: "#E6F7EC",
  verdeTexto: "#15803D",

  ambarSuave: "#FEF6E0",
  ambarTexto: "#B45309",

  vermelho: "#EF4444",
  vermelhoSuave: "#FDECEC",
  vermelhoTexto: "#B91C1C",

  cinza: "#94A3B8",
  cinzaSuave: "#F1F5F9",
  cinzaTexto: "#475569",

  overlay: "rgba(15, 23, 42, 0.45)",
};

/* ------------------------------------------------------------------ */
/* Tokens de layout                                                    */
/* ------------------------------------------------------------------ */
const ESPACO = 20; // margem lateral padrão
const LARGURA_MAXIMA = 720; // evita que a tela estique demais no web/tablet

const sombraSuave = {
  shadowColor: "#0F172A",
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
  scroll: {
    flex: 1,
  },
  scrollConteudo: {
    paddingBottom: 48,
  },
  bloco: {
    paddingHorizontal: ESPACO,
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

  /* ------------------------- Títulos de seção ----------------------- */
  secao: {
    marginTop: 26,
  },
  secaoCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 14,
  },
  secaoTitulo: {
    flexShrink: 1,
    fontSize: 18,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.3,
  },
  secaoContagem: {
    minWidth: 28,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
  },
  secaoContagemTexto: {
    fontSize: 12.5,
    fontWeight: "700",
    color: cores.primariaEscura,
  },

  /* ----------------------------- Avatar ----------------------------- */
  avatar: {
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarTexto: {
    fontWeight: "800",
    color: cores.primaria,
  },

  /* ------------------------- Card de perfil ------------------------- */
  perfilCard: {
    alignItems: "center",
    backgroundColor: cores.superficie,
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 20,
    ...sombraSuave,
  },
  perfilNome: {
    fontSize: 21,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.4,
    textAlign: "center",
    marginTop: 14,
  },
  perfilEmail: {
    fontSize: 14,
    color: cores.textoSecundario,
    marginTop: 3,
    marginBottom: 14,
  },
  selo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  seloPonto: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  seloTexto: {
    fontSize: 12.5,
    fontWeight: "700",
  },

  /* ----------------------------- Indicadores ------------------------ */
  indicadores: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  indicador: {
    flex: 1,
    backgroundColor: cores.superficie,
    borderRadius: 20,
    padding: 14,
    ...sombraSuave,
  },
  indicadorIcone: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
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

  /* ------------------------ Informações pessoais -------------------- */
  infoCard: {
    backgroundColor: cores.superficie,
    borderRadius: 22,
    paddingVertical: 6,
    paddingHorizontal: 16,
    ...sombraSuave,
  },
  infoLinha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 12,
  },
  infoIcone: {
    width: 40,
    height: 40,
    borderRadius: 13,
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
    fontSize: 15,
    fontWeight: "700",
    color: cores.texto,
    marginTop: 1,
  },
  infoSeparador: {
    height: 1,
    backgroundColor: cores.borda,
    marginLeft: 54,
  },

  /* ------------------------- Cards de consultas --------------------- */
  lista: {
    gap: 12,
  },
  card: {
    backgroundColor: cores.superficie,
    borderRadius: 20,
    padding: 14,
    ...sombraSuave,
  },
  cardTopo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardInfo: {
    flex: 1,
  },
  medicoNome: {
    fontSize: 15.5,
    fontWeight: "800",
    color: cores.texto,
    letterSpacing: -0.2,
  },
  medicoEspecialidade: {
    fontSize: 13,
    color: cores.textoSecundario,
    marginTop: 2,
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
  cardRodape: {
    flexDirection: "row",
    gap: 12,
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: cores.fundo,
  },
  cardRodapeItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardRodapeTexto: {
    flexShrink: 1,
    fontSize: 13.5,
    fontWeight: "700",
    color: cores.texto,
  },

  /* ------------------------ Filtros do histórico -------------------- */
  chipsConteudo: {
    paddingHorizontal: ESPACO,
    paddingBottom: 16,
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
    fontWeight: "700",
  },
  mesTitulo: {
    fontSize: 13,
    fontWeight: "700",
    color: cores.textoSecundario,
    marginTop: 6,
  },
  botaoMais: {
    marginTop: 14,
    height: 46,
    borderRadius: 16,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoMaisTexto: {
    fontSize: 14,
    fontWeight: "700",
    color: cores.primaria,
  },

  /* ---------------------------- Estado vazio ------------------------ */
  vazio: {
    alignItems: "center",
    backgroundColor: cores.superficie,
    borderRadius: 20,
    paddingVertical: 26,
    paddingHorizontal: 24,
    ...sombraSuave,
  },
  vazioIcone: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: cores.primariaSuave,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  vazioTitulo: {
    fontSize: 15.5,
    fontWeight: "800",
    color: cores.texto,
    textAlign: "center",
  },
  vazioTexto: {
    fontSize: 13.5,
    lineHeight: 20,
    color: cores.textoSecundario,
    textAlign: "center",
    marginTop: 5,
  },

  /* --------------------- Ações administrativas ---------------------- */
  acoesCard: {
    gap: 10,
  },
  botaoAcao: {
    minHeight: 52,
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  botaoAcaoTexto: {
    fontSize: 15,
    fontWeight: "700",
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
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 5,
  },
  avisoTexto: {
    flexShrink: 1,
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
  },

  /* ------------------- Modal de confirmação ------------------------- */
  confirmaOverlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: ESPACO,
    backgroundColor: cores.overlay,
  },
  overlayToque: {
    ...StyleSheet.absoluteFillObject,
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
  confirmaBotaoVoltarTexto: {
    fontSize: 15,
    fontWeight: "700",
    color: cores.textoSecundario,
  },
  confirmaBotaoTexto: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});

export default styles;