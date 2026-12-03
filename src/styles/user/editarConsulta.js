
import { StyleSheet } from "react-native";

const MARCA = "#2B5443";
const TEXTO = "#1D3329";
const MUTED = "#6B7D73";
const BORDA = "#DCE2DD";

export default StyleSheet.create({
  flex: { flex: 1 },

  container: {
    flex: 1,
    backgroundColor: "#EFF0EE",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 13,
    backgroundColor: "#EFF0EE",
  },

  voltarBotao: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDA,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTexto: {
    flex: 1,
  },

  headerTitulo: {
    fontSize: 21,
    fontWeight: "800",
    color: TEXTO,
    letterSpacing: -0.5,
  },

  headerSubtitulo: {
    fontSize: 12,
    color: MUTED,
    marginTop: 4,
  },

  conteudo: {
    paddingHorizontal: 20,
    paddingBottom: 28,
  },

  avisoTopo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#2B5443",
    borderRadius: 19,
    padding: 18,
    marginBottom: 27,
  },

  avisoTopoIcone: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.17)",
    justifyContent: "center",
    alignItems: "center",
  },

  avisoTopoTitulo: {
    fontSize: 15,
    fontWeight: "800",
    color: '#FBE3B8',
    marginBottom: 5,
  },

  avisoTopoDescricao: {
    fontSize: 12,
    lineHeight: 18,
    color: "#E3EEE6",
  },

  tituloSecaoLinha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 13,
  },

  tituloSecao: {
    color: TEXTO,
    fontWeight: "800",
    fontSize: 17,
    letterSpacing: -0.2,
  },

  secaoCabecalho: {
    marginTop: 27,
    marginBottom: 15,
  },

  subtituloSecao: {
    color: MUTED,
    fontSize: 12,
    marginTop: 5,
  },

  badge: {
    flexDirection: "row",
    flexShrink: 1,
    alignItems: "center",
    backgroundColor: "#F7ECD9",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 50,
    gap: 6,
  },

  badgePonto: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#B8802F",
  },

  badgeTexto: {
    color: "#B8802F",
    fontSize: 11,
    fontWeight: "700",
    flexShrink: 1,
  },

  badgeConfirmada: { backgroundColor: "#E3EEE6" },
  badgePontoConfirmada: { backgroundColor: "#3E8465" },
  badgeTextoConfirmada: { color: "#2B5443" },

  cardConsulta: {
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    borderWidth: 1,
    borderColor: BORDA,
    padding: 17,
  },

  medicoLinha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  avatar: {
    width: 59,
    height: 59,
    borderRadius: 17,
    backgroundColor: "#E3EEE6",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarTexto: {
    color: "#2F4439",
    fontSize: 18,
    fontWeight: "800",
  },

  medicoNome: {
    fontSize: 16,
    color: TEXTO,
    fontWeight: "800",
    marginBottom: 4,
  },

  medicoEspecialidade: {
    color: MARCA,
    fontSize: 13,
    fontWeight: "600",
  },

  medicoTipo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 7,
  },

  medicoTipoTexto: {
    fontSize: 11,
    color: "#93A399",
  },

  linhaDivisoria: {
    height: 1,
    backgroundColor: "#E8ECE8",
    marginVertical: 17,
  },

  metaLinha: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 11,
    marginBottom: 13,
  },

  metaTexto: {
    flex: 1,
    fontSize: 12.5,
    color: "#4F6158",
    lineHeight: 19,
    fontWeight: "500",
  },

  mesesLista: {
    gap: 9,
    paddingBottom: 4,
  },

  mesChip: {
    width: 73,
    minHeight: 62,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: BORDA,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },

  mesChipAtivo: {
    backgroundColor: MARCA,
    borderColor: MARCA,
  },

  mesChipNome: {
    color: "#4F6158",
    fontWeight: "800",
    fontSize: 13,
  },

  mesChipAno: {
    color: "#93A399",
    fontSize: 10,
    fontWeight: "600",
  },

  mesChipTextoAtivo: {
    color: "#FFFFFF",
  },

  mesNavegacao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 17,
    marginBottom: 12,
  },

  mesSeta: {
    width: 35,
    height: 35,
    backgroundColor: "#FFFFFF",
    borderColor: BORDA,
    borderWidth: 1,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  botaoInativo: {
    opacity: 0.35,
  },

  mesTitulo: {
    color: TEXTO,
    fontSize: 15,
    fontWeight: "800",
  },

  calendarioCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDA,
    borderRadius: 19,
    paddingHorizontal: 10,
    paddingTop: 16,
    paddingBottom: 16,
  },

  calendarioLegenda: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginBottom: 17,
  },

  legendaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  legendaPonto: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  legendaTexto: {
    fontSize: 10.5,
    color: MUTED,
  },

  calendarioGrade: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  calendarioCelula: {
    width: "14.285714%",
    height: 43,
    alignItems: "center",
    justifyContent: "center",
  },

  diaSemana: {
    color: "#93A399",
    fontSize: 12,
    fontWeight: "800",
  },

  diaBotao: {
    width: 37,
    height: 37,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  diaSelecionado: {
    backgroundColor: MARCA,
  },

  diaOriginal: {
    backgroundColor: "#EEF4F0",
    borderWidth: 1,
    borderColor: "#BFDCCB",
  },

  diaTexto: {
    color: "#2F4439",
    fontSize: 13,
    fontWeight: "700",
  },

  diaTextoIndisponivel: {
    color: "#C9D4CC",
  },

  diaTextoSelecionado: {
    color: "#FFFFFF",
  },

  diaMarcaOriginal: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: MARCA,
    marginTop: 2,
    position: "absolute",
    bottom: 3,
  },

  calendarioNota: {
    color: "#93A399",
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
    paddingHorizontal: 8,
    marginTop: 12,
  },

  horariosCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDA,
    padding: 15,
  },

  horariosGrade: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },

  horarioBotao: {
    width: "30.9%",
    minHeight: 42,
    borderWidth: 1,
    borderColor: "#DCE2DD",
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },

  horarioBotaoAtivo: {
    backgroundColor: MARCA,
    borderColor: MARCA,
  },

  horarioTexto: {
    fontSize: 12,
    color: "#4F6158",
    fontWeight: "700",
  },

  horarioTextoAtivo: {
    color: "#FFFFFF",
  },

  semHorarios: {
    color: MUTED,
    fontSize: 12,
    textAlign: "center",
    paddingVertical: 14,
    lineHeight: 19,
  },

  estadoHorarios: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 12,
  },

  erroTexto: {
    color: "#B54A4A",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
  },

  tentarNovamenteTexto: {
    color: MARCA,
    fontWeight: "700",
    padding: 6,
  },

  erroEnvio: {
    marginBottom: 10,
  },

  horarioAtualNota: {
    color: MUTED,
    marginTop: 12,
    fontSize: 11,
  },

  motivoCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDA,
    borderRadius: 17,
    padding: 14,
  },

  motivoInput: {
    color: TEXTO,
    minHeight: 90,
    fontSize: 13,
    lineHeight: 20,
    padding: 0,
  },

  caracteres: {
    textAlign: "right",
    color: "#93A399",
    fontSize: 11,
    marginTop: 8,
  },

  resumoNovo: {
    marginTop: 28,
    backgroundColor: "#EEF4F0",
    padding: 16,
    borderRadius: 18,
  },

  resumoTituloLinha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },

  resumoTitulo: {
    color: "#2B5443",
    fontSize: 15,
    fontWeight: "800",
  },

  comparacao: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 5,
    flexWrap: "wrap",
  },

  comparacaoColuna: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 11,
    borderWidth: 1,
    borderColor: "#DCE2DD",
  },

  comparacaoColunaNova: {
    borderColor: "#BFDCCB",
  },

  comparacaoSeta: {
    justifyContent: "center",
    alignItems: "center",
    width: 20,
  },

  comparacaoRotulo: {
    fontSize: 10,
    color: MUTED,
    fontWeight: "800",
    marginBottom: 7,
    letterSpacing: 0.5,
  },

  comparacaoData: {
    color: TEXTO,
    fontSize: 11,
    fontWeight: "700",
    lineHeight: 16,
  },

  comparacaoHora: {
    color: MARCA,
    fontSize: 15,
    fontWeight: "800",
    marginTop: 7,
  },

  comparacaoMotivo: {
    color: MUTED,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 9,
  },

  semAlteracoes: {
    color: "#6B7D73",
    fontSize: 11,
    textAlign: "center",
    width: "100%",
    marginTop: 7,
  },

  infoRodape: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    paddingHorizontal: 4,
    marginTop: 15,
  },

  infoRodapeTexto: {
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
    color: MUTED,
  },

  footer: {
    borderTopWidth: 1,
    borderTopColor: BORDA,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },

  confirmarBotao: {
    height: 51,
    backgroundColor: MARCA,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },

  confirmarBotaoDesabilitado: {
    backgroundColor: "#BFDCCB",
  },

  confirmarTexto: {
    color: '#FBE3B8',
    fontSize: 14,
    fontWeight: "800",
  },

  modalFundo: {
    flex: 1,
    backgroundColor: "rgba(20,40,32,0.55)",
    justifyContent: "center",
    paddingHorizontal: 18,
  },

  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    padding: 20,
    alignItems: "center",
    maxHeight: "90%",
  },

  modalFechar: {
    alignSelf: "flex-end",
    padding: 4,
  },

  modalIcone: {
    width: 63,
    height: 63,
    borderRadius: 20,
    backgroundColor: "#EEF4F0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
    marginTop: 4,
  },

  modalTitulo: {
    color: TEXTO,
    fontSize: 19,
    fontWeight: "800",
    textAlign: "center",
  },

  modalDescricao: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 20,
  },

  modalAcoes: {
    flexDirection: "row",
    gap: 9,
    width: "100%",
    marginTop: 18,
  },

  modalVoltar: {
    flex: 1,
    backgroundColor: "#EFF0EE",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 46,
  },

  modalVoltarTexto: {
    color: "#4F6158",
    fontWeight: "800",
    fontSize: 12,
  },

  modalConfirmar: {
    flex: 1.6,
    backgroundColor: MARCA,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: 6,
  },

  modalConcluir: {
    width: "100%",
    minHeight: 46,
    backgroundColor: MARCA,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  modalConfirmarTexto: {
    color: '#FBE3B8',
    fontWeight: "800",
    fontSize: 12,
    textAlign: "center",
  },
});
