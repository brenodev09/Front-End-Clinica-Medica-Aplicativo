
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFF0EE",
  },

  conteudo: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 35,
  },

  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  botaoVoltar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#DCE2DD",
    marginRight: 13,
  },

  cabecalhoTexto: {
    flex: 1,
  },

  titulo: {
    fontSize: 23,
    fontWeight: "700",
    color: "#1D3329",
  },

  subtitulo: {
    fontSize: 13,
    color: "#6B7D73",
    marginTop: 4,
  },

  identificacao: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DCE2DD",
    marginBottom: 20,
  },

  identificacaoIcone: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#EEF4F0",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  identificacaoTexto: {
    flex: 1,
  },

  identificacaoTitulo: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1D3329",
  },

  identificacaoDescricao: {
    fontSize: 11,
    color: "#93A399",
    marginTop: 4,
  },

  status: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusAtivo: {
    backgroundColor: "#E3EEE6",
  },

  statusInativo: {
    backgroundColor: "#EFF0EE",
  },

  statusPonto: {
    width: 6,
    height: 6,
    borderRadius: 5,
    marginRight: 5,
  },

  pontoAtivo: {
    backgroundColor: "#2F6B50",
  },

  pontoInativo: {
    backgroundColor: "#93A399",
  },

  statusTexto: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2B5443",
  },

  statusTextoInativo: {
    color: "#6B7D73",
  },

  secao: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#DCE2DD",
  },

  secaoCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  iconeSecao: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#EEF4F0",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  tituloSecao: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1D3329",
  },

  descricaoSecao: {
    fontSize: 11,
    color: "#93A399",
    marginTop: 3,
  },

  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4F6158",
    marginBottom: 9,
  },

  inputMotivo: {
    minHeight: 90,
    backgroundColor: "#EFF0EE",
    borderWidth: 1,
    borderColor: "#DCE2DD",
    borderRadius: 12,
    padding: 13,
    fontSize: 13,
    color: "#1D3329",
  },

  contador: {
    fontSize: 10,
    color: "#93A399",
    textAlign: "right",
    marginTop: 6,
  },

  labelSugestoes: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7D73",
    marginTop: 17,
    marginBottom: 10,
  },

  sugestoes: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  chip: {
    paddingHorizontal: 11,
    paddingVertical: 9,
    backgroundColor: "#EFF0EE",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#DCE2DD",
  },

  chipSelecionado: {
    backgroundColor: "#EEF4F0",
    borderColor: "#2B5443",
  },

  chipTexto: {
    fontSize: 11,
    color: "#6B7D73",
    fontWeight: "500",
  },

  chipTextoSelecionado: {
    color: "#2B5443",
    fontWeight: "700",
  },

  campoData: {
    height: 50,
    backgroundColor: "#EFF0EE",
    borderWidth: 1,
    borderColor: "#DCE2DD",
    borderRadius: 12,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  valorCampo: {
    fontSize: 13,
    color: "#1D3329",
    fontWeight: "600",
    marginLeft: 10,
    flex: 1,
  },

  editarCampo: {
    fontSize: 11,
    color: "#2B5443",
    fontWeight: "700",
  },

  divisor: {
    height: 1,
    backgroundColor: "#DCE2DD",
    marginVertical: 7,
  },

  linhaDiaInteiro: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },

  diaInteiroTexto: {
    flex: 1,
    paddingRight: 10,
  },

  tituloDiaInteiro: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1D3329",
  },

  descricaoDiaInteiro: {
    fontSize: 11,
    color: "#93A399",
    marginTop: 4,
  },

  horarios: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },

  horarioItem: {
    flex: 1,
  },

  campoHorario: {
    height: 49,
    backgroundColor: "#EFF0EE",
    borderWidth: 1,
    borderColor: "#DCE2DD",
    borderRadius: 12,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  resumo: {
    backgroundColor: "#EEF4F0",
    borderRadius: 16,
    padding: 17,
    borderWidth: 1,
    borderColor: "#E3EEE6",
    marginBottom: 20,
  },

  resumoCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  iconeResumo: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#E3EEE6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },

  tituloResumo: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2B5443",
  },

  resumoLinha: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 10,
  },

  resumoLabel: {
    fontSize: 11,
    color: "#6B7D73",
  },

  resumoValor: {
    flex: 1,
    fontSize: 11,
    fontWeight: "600",
    color: "#1D3329",
    textAlign: "right",
  },

  avisoAlteracao: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7ECD9",
    padding: 10,
    borderRadius: 9,
    marginTop: 5,
    gap: 7,
  },

  avisoTexto: {
    fontSize: 11,
    color: "#8A5F28",
    fontWeight: "600",
  },

  botaoSalvar: {
    height: 53,
    backgroundColor: "#2B5443",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
  },

  botaoSalvarSemAlteracao: {
    backgroundColor: "#2B5443",
  },

  textoBotaoSalvar: {
    color: '#FBE3B8',
    fontSize: 14,
    fontWeight: "700",
  },

  botaoCancelar: {
    height: 49,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },

  textoBotaoCancelar: {
    color: "#6B7D73",
    fontSize: 13,
    fontWeight: "600",
  },

  rodape: {
    alignItems: "center",
    marginTop: 10,
  },

  textoRodape: {
    fontSize: 10,
    color: "#93A399",
    textAlign: "center",
  },
});
