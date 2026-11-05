
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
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
    borderColor: "#E2E8F0",
    marginRight: 13,
  },

  cabecalhoTexto: {
    flex: 1,
  },

  titulo: {
    fontSize: 23,
    fontWeight: "700",
    color: "#0F172A",
  },

  subtitulo: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
  },

  identificacao: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 20,
  },

  identificacaoIcone: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#EFF6FF",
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
    color: "#1E293B",
  },

  identificacaoDescricao: {
    fontSize: 11,
    color: "#94A3B8",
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
    backgroundColor: "#DCFCE7",
  },

  statusInativo: {
    backgroundColor: "#F1F5F9",
  },

  statusPonto: {
    width: 6,
    height: 6,
    borderRadius: 5,
    marginRight: 5,
  },

  pontoAtivo: {
    backgroundColor: "#16A34A",
  },

  pontoInativo: {
    backgroundColor: "#94A3B8",
  },

  statusTexto: {
    fontSize: 11,
    fontWeight: "700",
    color: "#15803D",
  },

  statusTextoInativo: {
    color: "#64748B",
  },

  secao: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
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
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  tituloSecao: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1E293B",
  },

  descricaoSecao: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 3,
  },

  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 9,
  },

  inputMotivo: {
    minHeight: 90,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    padding: 13,
    fontSize: 13,
    color: "#1E293B",
  },

  contador: {
    fontSize: 10,
    color: "#94A3B8",
    textAlign: "right",
    marginTop: 6,
  },

  labelSugestoes: {
    fontSize: 11,
    fontWeight: "600",
    color: "#64748B",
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
    backgroundColor: "#F1F5F9",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  chipSelecionado: {
    backgroundColor: "#EFF6FF",
    borderColor: "#2563EB",
  },

  chipTexto: {
    fontSize: 11,
    color: "#64748B",
    fontWeight: "500",
  },

  chipTextoSelecionado: {
    color: "#2563EB",
    fontWeight: "700",
  },

  campoData: {
    height: 50,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  valorCampo: {
    fontSize: 13,
    color: "#1E293B",
    fontWeight: "600",
    marginLeft: 10,
    flex: 1,
  },

  editarCampo: {
    fontSize: 11,
    color: "#2563EB",
    fontWeight: "700",
  },

  divisor: {
    height: 1,
    backgroundColor: "#E2E8F0",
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
    color: "#1E293B",
  },

  descricaoDiaInteiro: {
    fontSize: 11,
    color: "#94A3B8",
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
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  resumo: {
    backgroundColor: "#EFF6FF",
    borderRadius: 16,
    padding: 17,
    borderWidth: 1,
    borderColor: "#DBEAFE",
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
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },

  tituloResumo: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1E40AF",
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
    color: "#64748B",
  },

  resumoValor: {
    flex: 1,
    fontSize: 11,
    fontWeight: "600",
    color: "#1E293B",
    textAlign: "right",
  },

  avisoAlteracao: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF3C7",
    padding: 10,
    borderRadius: 9,
    marginTop: 5,
    gap: 7,
  },

  avisoTexto: {
    fontSize: 11,
    color: "#92400E",
    fontWeight: "600",
  },

  botaoSalvar: {
    height: 53,
    backgroundColor: "#2563EB",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
  },

  botaoSalvarSemAlteracao: {
    backgroundColor: "#2563EB",
  },

  textoBotaoSalvar: {
    color: "#FFFFFF",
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
    color: "#64748B",
    fontSize: 13,
    fontWeight: "600",
  },

  rodape: {
    alignItems: "center",
    marginTop: 10,
  },

  textoRodape: {
    fontSize: 10,
    color: "#94A3B8",
    textAlign: "center",
  },
});
