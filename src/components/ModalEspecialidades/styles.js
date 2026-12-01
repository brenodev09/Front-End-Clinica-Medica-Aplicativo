import { StyleSheet } from "react-native";

export const azul = "#1E6BFF";
const texto = "#0F1B33";
const textoSecundario = "#42516B";
const azulClaro = "#EAF2FF";

export default StyleSheet.create({
  raiz: {
    flex: 1,
    justifyContent: "flex-end",
  },
  fundo: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15, 27, 51, 0.45)",
  },
  areaFechar: {
    flex: 1,
  },
  painel: {
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  titulo: {
    color: texto,
    fontSize: 20,
    fontWeight: "700",
  },
  botaoFechar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: azulClaro,
  },
  lista: {
    flexGrow: 0,
    flexShrink: 1,
  },
  linha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E7EDF5",
  },
  linhaPressionada: {
    backgroundColor: azulClaro,
  },
  icone: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: azulClaro,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  imagem: {
    width: "100%",
    height: "100%",
  },
  textos: {
    flex: 1,
  },
  nome: {
    color: texto,
    fontSize: 15,
    fontWeight: "600",
  },
  indisponivel: {
    color: textoSecundario,
    fontSize: 13,
    marginTop: 2,
  },
  estado: {
    color: textoSecundario,
    textAlign: "center",
    paddingVertical: 24,
  },
});
