import { StyleSheet } from "react-native";

export const marca = "#2B5443";
const texto = "#1D3329";
const textoSecundario = "#4F6158";
const marcaClara = "#E3EEE6";

export default StyleSheet.create({
  raiz: {
    flex: 1,
    justifyContent: "flex-end",
  },
  fundo: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(20, 40, 32, 0.45)",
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
    backgroundColor: marcaClara,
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
    borderBottomColor: "#DCE2DD",
  },
  linhaPressionada: {
    backgroundColor: marcaClara,
  },
  icone: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: marcaClara,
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
