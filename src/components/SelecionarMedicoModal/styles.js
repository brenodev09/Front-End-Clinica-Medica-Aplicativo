import { StyleSheet } from "react-native";

export const cores = {
  marca: "#2B5443",
  texto: "#1D3329",
  secundaria: "#6B7D73",
};

const branco = "#FFFFFF";
const marcaClara = "#E3EEE6";
const cinzaClaro = "#E8ECE8";
const linha = { flexDirection: "row", alignItems: "center" };

export default StyleSheet.create({
  raiz: { flex: 1 },
  fundo: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(20, 40, 32, 0.42)",
  },
  posicionamento: { flex: 1, justifyContent: "flex-end" },
  painel: {
    width: "100%",
    maxWidth: 640,
    height: "90%",
    alignSelf: "center",
    backgroundColor: branco,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    boxShadow: "0 -5px 24px rgba(20, 40, 32, 0.12)",
  },
  alcaArea: {
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  alca: { width: 36, height: 4, borderRadius: 2, backgroundColor: "#C9D4CC" },
  cabecalho: { ...linha, gap: 12, paddingHorizontal: 18, paddingBottom: 12 },
  titulo: { color: cores.texto, fontSize: 21, fontWeight: "700" },
  subtitulo: { color: cores.secundaria, fontSize: 14, marginTop: 4 },
  fechar: {
    height: 44,
    width: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cinzaClaro,
  },
  busca: {
    ...linha,
    gap: 10,
    marginHorizontal: 18,
    paddingHorizontal: 12,
    minHeight: 46,
    borderRadius: 12,
    backgroundColor: cinzaClaro,
  },
  buscaInput: { flex: 1, minHeight: 46, color: cores.texto, fontSize: 15 },
  lista: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 12 },
  filtroTitulo: { ...linha, gap: 6, marginBottom: 8 },
  filtroTexto: { color: cores.texto, fontWeight: "600", fontSize: 13 },
  chips: { gap: 8, paddingRight: 2 },
  chip: { backgroundColor: cinzaClaro, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 18 },
  chipAtivo: { backgroundColor: cores.marca },
  chipTexto: { color: cores.texto, fontSize: 13 },
  chipTextoAtivo: { color: branco, fontWeight: "700" },
  contador: { color: cores.secundaria, fontSize: 13, marginTop: 12, marginBottom: 10 },
  card: {
    borderWidth: 1,
    borderColor: "#DCE2DD",
    borderRadius: 16,
    backgroundColor: branco,
    padding: 12,
    marginBottom: 10,
  },
  perfil: { ...linha, gap: 10, marginBottom: 10 },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: marcaClara,
    alignItems: "center",
    justifyContent: "center",
  },
  foto: { width: "100%", height: "100%" },
  dados: { flex: 1 },
  nome: { color: cores.texto, fontWeight: "700", fontSize: 15 },
  especialidade: { color: cores.marca, fontSize: 13, marginTop: 2 },
  crm: { color: cores.secundaria, fontSize: 12, marginTop: 2 },
  selecionar: {
    ...linha,
    justifyContent: "center",
    gap: 8,
    minHeight: 44,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: marcaClara,
  },
  pressionado: { opacity: 0.75 },
  acaoTexto: { color: "#2B5443", fontWeight: "700", fontSize: 14 },
  estado: { padding: 18, gap: 12, alignItems: "center" },
  estadoTexto: { color: cores.secundaria, textAlign: "center", paddingVertical: 8 },
});
