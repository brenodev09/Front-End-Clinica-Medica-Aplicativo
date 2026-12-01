import { StyleSheet } from "react-native";

export const cores = {
  azul: "#1E6BFF",
  texto: "#0F1B33",
  secundaria: "#65748C",
};

const branco = "#FFFFFF";
const azulClaro = "#EAF2FF";
const cinzaClaro = "#F0F4F9";
const linha = { flexDirection: "row", alignItems: "center" };

export default StyleSheet.create({
  raiz: { flex: 1 },
  fundo: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15, 27, 51, 0.42)",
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
    boxShadow: "0 -5px 24px rgba(15, 27, 51, 0.12)",
  },
  alcaArea: {
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  alca: { width: 36, height: 4, borderRadius: 2, backgroundColor: "#C7D2E2" },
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
  chipAtivo: { backgroundColor: cores.azul },
  chipTexto: { color: cores.texto, fontSize: 13 },
  chipTextoAtivo: { color: branco, fontWeight: "700" },
  contador: { color: cores.secundaria, fontSize: 13, marginTop: 12, marginBottom: 10 },
  card: {
    borderWidth: 1,
    borderColor: "#E1EAF6",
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
    backgroundColor: azulClaro,
    alignItems: "center",
    justifyContent: "center",
  },
  foto: { width: "100%", height: "100%" },
  dados: { flex: 1 },
  nome: { color: cores.texto, fontWeight: "700", fontSize: 15 },
  especialidade: { color: cores.azul, fontSize: 13, marginTop: 2 },
  crm: { color: cores.secundaria, fontSize: 12, marginTop: 2 },
  selecionar: {
    ...linha,
    justifyContent: "center",
    gap: 8,
    minHeight: 44,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: azulClaro,
  },
  pressionado: { opacity: 0.75 },
  acaoTexto: { color: "#1556CC", fontWeight: "700", fontSize: 14 },
  estado: { padding: 18, gap: 12, alignItems: "center" },
  estadoTexto: { color: cores.secundaria, textAlign: "center", paddingVertical: 8 },
});
