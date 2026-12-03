
import { StyleSheet } from "react-native";

const MARCA = "#2B5443";
const TEXTO = "#1D3329";
const SECUNDARIO = "#6B7D73";
const BORDA = "#DCE2DD";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFF0EE",
  },

  scrollConteudo: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 45,
  },

  // Cabeçalho
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 26,
    gap: 14,
  },

  voltarBotao: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDA,
    justifyContent: "center",
    alignItems: "center",
  },

  headerTextos: {
    flex: 1,
  },

  headerTitulo: {
    fontSize: 22,
    fontWeight: "700",
    color: TEXTO,
    letterSpacing: -0.5,
  },

  headerSubtitulo: {
    fontSize: 13,
    color: SECUNDARIO,
    marginTop: 4,
  },

  // Card de resumo
  resumoCard: {
    backgroundColor: "#2B5443",
    padding: 20,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 14,
    elevation: 3,
    shadowColor: "#2B5443",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  resumoIcone: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.17)",
    justifyContent: "center",
    alignItems: "center",
  },

  resumoTextos: {
    flex: 1,
  },

  resumoTitulo: {
    color: '#FBE3B8',
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 5,
  },

  resumoDescricao: {
    color: "#E3EEE6",
    fontSize: 12,
    lineHeight: 19,
  },

  solicitacoesCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDA,
    borderRadius: 14,
    padding: 10,
    marginBottom: 20,
  },

  solicitacoesIcone: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#EEF4F0",
    alignItems: "center",
    justifyContent: "center",
  },

  solicitacoesTextos: {
    flex: 1,
    gap: 2,
  },

  solicitacoesTitulo: {
    fontSize: 14,
    fontWeight: "700",
    color: TEXTO,
  },

  solicitacoesSubtitulo: {
    fontSize: 12,
    color: SECUNDARIO,
  },

  erroSolicitacoesBotao: {
    marginBottom: 20,
  },

  erroSolicitacoes: {
    color: "#B54A4A",
    fontSize: 13,
    textAlign: "center",
    flexShrink: 1,
    paddingHorizontal: 12,
  },

  // Títulos das seções
  secaoCabecalho: {
    marginBottom: 18,
  },

  secaoTitulo: {
    fontSize: 19,
    fontWeight: "700",
    color: TEXTO,
    letterSpacing: -0.3,
  },

  secaoSubtitulo: {
    marginTop: 5,
    color: SECUNDARIO,
    fontSize: 13,
  },

  // Filtros
  abasContainer: {
    flexDirection: "row",
    backgroundColor: "#E8ECE8",
    padding: 5,
    borderRadius: 14,
    marginBottom: 27,
    gap: 4,
  },

  aba: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 11,
  },

  abaAtiva: {
    backgroundColor: "#FFFFFF",
    elevation: 2,
    shadowColor: "#1D3329",
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  abaTexto: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7D73",
  },

  abaTextoAtivo: {
    color: MARCA,
    fontWeight: "700",
  },

  listagemHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 17,
  },

  listagemTitulo: {
    fontSize: 16,
    color: TEXTO,
    fontWeight: "700",
  },

  contador: {
    backgroundColor: "#E3EEE6",
    minWidth: 25,
    height: 25,
    paddingHorizontal: 7,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  contadorTexto: {
    fontSize: 12,
    color: MARCA,
    fontWeight: "700",
  },

  mensagemCancelamento: {
    backgroundColor: "#EEF4F0",
    color: TEXTO,
    borderRadius: 11,
    padding: 12,
    marginBottom: 17,
    fontSize: 13,
    lineHeight: 19,
  },

  mensagemCancelamentoErro: {
    backgroundColor: "#FCE8E8",
    color: "#B54A4A",
  },

  // Cards de consultas
  listaCards: {
    gap: 17,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: BORDA,
    borderRadius: 19,
    padding: 17,
    elevation: 2,
    shadowColor: "#1D3329",
    shadowOpacity: 0.035,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
  },

  cardTopo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EFF0EE",
    gap: 8,
  },

  cardData: {
    fontSize: 12,
    fontWeight: "600",
    color: SECUNDARIO,
    flexShrink: 1,
  },

  statusBadge: {
    flexDirection: "row",
    flexShrink: 1,
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },

  statusPonto: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  statusTexto: {
    fontSize: 11,
    fontWeight: "700",
    flexShrink: 1,
  },

  cardConteudo: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 19,
    gap: 13,
  },

  avatar: {
    width: 61,
    height: 61,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },

  avatarTexto: {
    fontSize: 19,
    fontWeight: "700",
    color: "#2F4439",
  },

  medicoInformacoes: {
    flex: 1,
    gap: 4,
  },

  medicoNome: {
    fontSize: 16,
    fontWeight: "700",
    color: TEXTO,
  },

  medicoEspecialidade: {
    fontSize: 13,
    fontWeight: "500",
    color: MARCA,
  },

  registroLinha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 3,
  },

  registroTexto: {
    fontSize: 11,
    color: "#93A399",
  },

  // Informações de data e local
  infoContainer: {
    backgroundColor: "#EFF0EE",
    borderRadius: 13,
    padding: 14,
    gap: 13,
  },

  infoLinha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  infoTexto: {
    fontSize: 12,
    color: "#4F6158",
    fontWeight: "500",
    flex: 1,
  },

  // Rodapé e botões
  cardRodape: {
    marginTop: 16,
    gap: 13,
  },

  avisoSolicitacao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 11,
    backgroundColor: "#F7ECD9",
  },

  avisoSolicitacaoTexto: {
    flex: 1,
    color: "#8A5F28",
    fontSize: 13,
    lineHeight: 19,
  },

  avisoSolicitacaoTitulo: {
    fontWeight: "700",
  },

  detalhesBotao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEF4F0",
    borderRadius: 11,
    paddingVertical: 13,
    gap: 5,
  },

  detalhesTexto: {
    fontSize: 13,
    fontWeight: "700",
    color: MARCA,
  },

  acoesContainer: {
    flexDirection: "row",
    gap: 10,
  },

  editarBotao: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#BFDCCB",
    borderRadius: 11,
    paddingHorizontal: 8,
    paddingVertical: 12,
    gap: 7,
  },

  editarTexto: {
    color: MARCA,
    fontSize: 12,
    fontWeight: "700",
    flexShrink: 1,
    textAlign: "center",
  },

  cancelarBotao: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#F0C4C4",
    borderRadius: 11,
    paddingHorizontal: 8,
    paddingVertical: 12,
    gap: 6,
  },

  cancelarTexto: {
    color: "#B54A4A",
    fontSize: 12,
    fontWeight: "700",
    flexShrink: 1,
    textAlign: "center",
  },

  // Estado vazio
  estadoVazio: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDA,
    paddingHorizontal: 25,
    paddingVertical: 45,
    alignItems: "center",
  },

  estadoVazioIcone: {
    width: 85,
    height: 85,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EEF4F0",
    marginBottom: 20,
  },

  estadoVazioTitulo: {
    color: TEXTO,
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },

  estadoVazioDescricao: {
    color: SECUNDARIO,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 9,
  },

  estadoVazioBotao: {
    backgroundColor: MARCA,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 19,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 23,
  },

  estadoVazioBotaoTexto: {
    color: '#FBE3B8',
    fontSize: 13,
    fontWeight: "700",
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(20,40,32,0.5)",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  modalScroll: {
    flexGrow: 0,
  },

  modalConteudo: {
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    padding: 25,
    alignItems: "center",
  },

  modalFechar: {
    alignSelf: "flex-end",
    padding: 3,
  },

  modalIcone: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: "#EEF4F0",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 3,
    marginBottom: 18,
  },

  modalIconeAlerta: {
    backgroundColor: "#FCE8E8",
  },

  modalTitulo: {
    fontSize: 19,
    fontWeight: "700",
    color: TEXTO,
    textAlign: "center",
  },

  modalDescricao: {
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    color: SECUNDARIO,
    marginTop: 11,
    marginBottom: 25,
  },

  modalMotivo: {
    width: "100%",
    marginBottom: 18,
    gap: 8,
  },

  modalMotivoRotulo: {
    color: TEXTO,
    fontSize: 12,
    fontWeight: "700",
  },

  modalMotivoInput: {
    minHeight: 72,
    maxHeight: 128,
    borderWidth: 1,
    borderColor: BORDA,
    borderRadius: 11,
    padding: 10,
    color: TEXTO,
    fontSize: 13,
    textAlignVertical: "top",
  },

  modalErro: {
    color: "#B54A4A",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginBottom: 14,
  },

  modalAcoes: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },

  modalVoltarBotao: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    backgroundColor: "#EFF0EE",
    borderRadius: 11,
    justifyContent: "center",
  },

  modalVoltarTexto: {
    color: "#4F6158",
    fontWeight: "700",
    fontSize: 12,
  },

  modalConfirmarCancelar: {
    flex: 1.5,
    backgroundColor: "#B54A4A",
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },

  modalConfirmarTexto: {
    color: '#FBE3B8',
    fontWeight: "700",
    fontSize: 12,
    textAlign: "center",
  },

  modalEntendiBotao: {
    backgroundColor: MARCA,
    width: "100%",
    paddingVertical: 15,
    borderRadius: 11,
    alignItems: "center",
  },

  modalEntendiTexto: {
    color: '#FBE3B8',
    fontWeight: "700",
    fontSize: 13,
  },
});
