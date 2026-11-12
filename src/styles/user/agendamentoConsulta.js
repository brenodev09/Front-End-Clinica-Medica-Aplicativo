
import { StyleSheet, Platform } from "react-native";

const C = {
  blue: "#2563EB",
  blueDark: "#1D4ED8",
  blueLight: "#EAF1FF",
  background: "#F5F7FC",
  white: "#FFFFFF",
  title: "#18243B",
  text: "#42516B",
  muted: "#8795AC",
  border: "#E7EDF5",
};

const shadow = Platform.select({
  ios: {
    shadowColor: "#203864",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
  },
  android: {
    elevation: 3,
  },
  web: {
    boxShadow: "0px 5px 18px rgba(32, 56, 100, 0.06)",
  },
});

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 28,
    gap: 25,
  },

  // HEADER
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 18,
    gap: 12,
  },

  botaoVoltar: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: C.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: C.border,
  },

  headerCentro: {
    flex: 1,
  },

  headerTitulo: {
    fontSize: 19,
    fontWeight: "800",
    color: C.title,
    letterSpacing: -0.4,
  },

  headerSubtitulo: {
    fontSize: 12,
    color: C.muted,
    marginTop: 4,
  },

  headerIcone: {
    width: 43,
    height: 43,
    backgroundColor: C.blueLight,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  // CARD MÉDICO
  cardMedico: {
    height: 180,
    backgroundColor: C.blue,
    borderRadius: 24,
    overflow: "hidden",
    position: "relative",
    ...shadow,
  },

  decoracaoCard: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "#3B76F2",
    right: -90,
    top: -65,
  },

  cardMedicoConteudo: {
    flex: 1,
    flexDirection: "row",
    paddingLeft: 19,
    paddingTop: 19,
  },

  informacoesMedico: {
    flex: 1,
    zIndex: 2,
    paddingBottom: 17,
  },

  tagEspecialidade: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 6,
    maxWidth: "100%",
  },

  tagEspecialidadeTexto: {
    fontSize: 10,
    fontWeight: "600",
    color: C.white,
    flexShrink: 1,
  },

  nomeMedico: {
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.7,
    lineHeight: 27,
    color: C.white,
    marginTop: 14,
  },

  crmContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 8,
  },

  crmTexto: {
    color: "#DCE9FF",
    fontSize: 11,
    fontWeight: "500",
  },

  tagAgendamento: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: "auto",
  },

  tagAgendamentoTexto: {
    fontSize: 10,
    color: "#E5EDFF",
  },

  fotoContainer: {
    width: "39%",
    height: "100%",
    alignSelf: "flex-end",
    justifyContent: "flex-end",
    marginLeft: 4,
    overflow: "hidden",
    borderTopLeftRadius: 25,
  },

  fotoMedico: {
    width: "100%",
    height: "100%",
  },

  fotoFallback: {
    width: "100%",
    height: "95%",
    backgroundColor: "#DBEAFE",
    borderTopLeftRadius: 55,
    alignItems: "center",
    justifyContent: "center",
  },

  // SEÇÕES
  secao: {
    gap: 13,
  },

  tituloSecaoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  tituloSecaoEsquerda: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  iconeTitulo: {
    width: 35,
    height: 35,
    backgroundColor: C.blueLight,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  tituloSecao: {
    fontSize: 18,
    fontWeight: "800",
    color: C.title,
    letterSpacing: -0.3,
  },

  // CALENDÁRIO
  calendarioContainer: {
    backgroundColor: C.white,
    borderRadius: 22,
    paddingVertical: 17,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#EDF1F7",
    ...shadow,
  },

  mesCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
    paddingHorizontal: 3,
  },

  mesTitulo: {
    fontSize: 16,
    fontWeight: "800",
    color: C.title,
  },

  mesSubtitulo: {
    fontSize: 11,
    color: C.muted,
    marginTop: 4,
  },

  mesNavegacao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  botaoMes: {
    width: 32,
    height: 32,
    backgroundColor: C.background,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  botaoMesDesativado: {
    opacity: 0.5,
  },

  listaDatas: {
    flexDirection: "row",
    gap: 8,
    paddingBottom: 2,
  },

  cardData: {
    width: 53,
    height: 81,
    borderRadius: 15,
    backgroundColor: C.background,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "transparent",
  },

  cardDataSelecionada: {
    backgroundColor: C.blue,
    borderColor: C.blue,
  },

  diaSemana: {
    fontSize: 11,
    color: C.muted,
    fontWeight: "600",
    marginBottom: 7,
  },

  numeroDia: {
    fontSize: 19,
    fontWeight: "800",
    color: C.title,
  },

  textoDataSelecionada: {
    color: C.white,
  },

  indicadorData: {
    width: 4,
    height: 4,
    borderRadius: 3,
    backgroundColor: "#C6D5EC",
    marginTop: 7,
  },

  indicadorDataSelecionada: {
    backgroundColor: C.white,
  },

  // HORÁRIOS
  horariosContainer: {
    backgroundColor: C.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EDF1F7",
    ...shadow,
  },

  horariosDescricao: {
    fontSize: 12,
    color: C.muted,
    marginBottom: 15,
  },

  periodosContainer: {
    flexDirection: "row",
    backgroundColor: C.background,
    borderRadius: 14,
    padding: 4,
    gap: 4,
    marginBottom: 22,
  },

  periodoBotao: {
    flex: 1,
    minWidth: 0,
    height: 41,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  periodoBotaoAtivo: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: "#DDE8FB",
  },

  periodoTexto: {
    fontSize: 11,
    fontWeight: "600",
    color: C.muted,
  },

  periodoTextoAtivo: {
    color: C.blue,
    fontWeight: "800",
  },

  horariosCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  horariosTitulo: {
    fontSize: 14,
    fontWeight: "800",
    color: C.title,
  },

  horariosQuantidade: {
    fontSize: 11,
    color: C.blue,
    backgroundColor: C.blueLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    overflow: "hidden",
    fontWeight: "600",
  },

  gridHorarios: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 11,
  },

  botaoHorario: {
    width: "31%",
    minHeight: 46,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#E2E8F2",
    backgroundColor: C.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  horarioSelecionado: {
    backgroundColor: C.blue,
    borderColor: C.blue,
  },

  horarioOcupado: {
    backgroundColor: "#F4F5F7",
    borderColor: "#F0F1F3",
  },

  horarioTexto: {
    fontSize: 13,
    fontWeight: "600",
    color: C.title,
  },

  horarioTextoSelecionado: {
    color: C.white,
  },

  horarioTextoOcupado: {
    color: "#BCC5D0",
    textDecorationLine: "line-through",
  },

  // MOTIVO DA CONSULTA

  tagOpcional: {
    backgroundColor: "#EAF1FF",
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
  },

  tagOpcionalTexto: {
    fontSize: 11,
    fontWeight: "600",
    color: "#2563EB",
  },

  motivoContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 17,
    borderWidth: 1,
    borderColor: "#EDF1F7",
    gap: 13,
    ...shadow,
  },

  motivoDescricao: {
    fontSize: 12,
    color: "#8795AC",
    lineHeight: 19,
  },

  motivoInput: {
    backgroundColor: "#F5F7FC",
    borderWidth: 1,
    borderColor: "#E7EDF5",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 13,
    minHeight: 110,
    fontSize: 13,
    color: "#18243B",
    lineHeight: 20,
  },

  motivoRodape: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  motivoDica: {
    flex: 1,
    fontSize: 10,
    color: "#9AA8BC",
    lineHeight: 15,
  },

  motivoContador: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8795AC",
  },

  // LEGENDA
  legendaContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 15,
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  legendaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  legendaLivre: {
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: "#B8C6DA",
  },

  legendaSelecionado: {
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: C.blue,
  },

  legendaOcupado: {
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: "#D7DCE4",
  },

  legendaTexto: {
    fontSize: 10,
    color: C.muted,
  },

  // RESUMO
  resumoContainer: {
    backgroundColor: C.white,
    borderRadius: 19,
    padding: 17,
    borderWidth: 1,
    borderColor: C.border,
    gap: 9,
  },

  resumoCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 3,
  },

  resumoIcone: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: C.blueLight,
    alignItems: "center",
    justifyContent: "center",
  },

  resumoTitulo: {
    fontSize: 13,
    fontWeight: "800",
    color: C.title,
  },

  resumoData: {
    fontSize: 14,
    fontWeight: "700",
    color: C.title,
    textTransform: "capitalize",
  },

  resumoHorarioRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  resumoHorario: {
    fontSize: 12,
    color: C.muted,
    fontWeight: "500",
  },

  // AVISO
  avisoContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
    paddingHorizontal: 5,
  },

  avisoTexto: {
    flex: 1,
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
  },

  // RODAPÉ FIXO
  footer: {
    backgroundColor: C.white,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },

  footerInformacoes: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  footerLabel: {
    color: C.muted,
    fontSize: 11,
    marginBottom: 3,
  },

  footerHorario: {
    color: C.title,
    fontSize: 20,
    fontWeight: "800",
  },

  footerDataBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: C.blueLight,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },

  footerDataTexto: {
    color: C.blue,
    fontSize: 12,
    fontWeight: "700",
  },

  botaoContinuar: {
    height: 52,
    backgroundColor: C.blue,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  botaoContinuarDesativado: {
    backgroundColor: "#A9BCE1",
  },

  botaoContinuarTexto: {
    color: C.white,
    fontSize: 15,
    fontWeight: "800",
  },
});
