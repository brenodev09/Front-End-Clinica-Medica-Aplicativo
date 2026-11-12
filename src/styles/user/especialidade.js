
import { StyleSheet, Platform } from "react-native";

const COLORS = {
  primary: "#2563EB",
  primaryLight: "#E8F0FF",
  background: "#F5F7FC",
  white: "#FFFFFF",
  title: "#18243B",
  text: "#40506A",
  muted: "#8795AC",
  border: "#E7EDF5",
  green: "#0CA66B",
  greenLight: "#E5F8EE",
};

const shadow = Platform.select({
  ios: {
    shadowColor: "#1B3766",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
  },
  android: {
    elevation: 3,
  },
  default: {
    shadowColor: "#1B3766",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
  },
});

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  // CABEÇALHO
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 24,
    gap: 12,
  },

  botaoVoltar: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  headerTextos: {
    flex: 1,
  },

  headerTitulo: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.title,
    letterSpacing: -0.6,
  },

  headerSubtitulo: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 3,
  },

  headerIcone: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },

  // INTRODUÇÃO
  introducao: {
    marginBottom: 23,
  },

  introducaoTitulo: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.title,
    marginBottom: 7,
  },

  introducaoDescricao: {
    fontSize: 13,
    color: COLORS.muted,
    lineHeight: 20,
    maxWidth: 320,
  },

  // BUSCA
  buscaContainer: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 18,
  },

 

  limparBusca: {
    color: COLORS.primary,
    fontWeight: "600",
    fontSize: 12,
  },

  // FILTROS
  filtrosContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingBottom: 5,
    marginBottom: 24,
  },

  filtroBotao: {
    minHeight: 39,
    paddingHorizontal: 16,
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 5,
  },

  filtroAtivo: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filtroTexto: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.text,
  },

  filtroTextoAtivo: {
    color: COLORS.white,
  },

  // SEÇÃO DE MÉDICOS
  secaoMedicos: {
    gap: 16,
  },

  secaoCabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 3,
  },

  secaoTitulo: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.title,
    letterSpacing: -0.4,
  },

  secaoSubtitulo: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
  },

  iconeSecao: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },

  // CARD DO MÉDICO
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EFF2F8",
    ...shadow,
  },

  cardTopo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  fotoMedico: {
    width: 78,
    height: 84,
    borderRadius: 15,
    backgroundColor: COLORS.primaryLight,
  },

  infoMedico: {
    flex: 1,
    justifyContent: "center",
  },

  nomeMedico: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.title,
    marginBottom: 5,
    letterSpacing: -0.2,
  },

  especialidadeMedico: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 5,
  },

  crmMedico: {
    fontSize: 12,
    color: COLORS.muted,
  },

  // STATUS
  statusContainer: {
    flexDirection: "row",
    marginTop: 12,
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.greenLight,
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 6,
    gap: 6,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.green,
  },

  statusTexto: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.green,
  },

  statusIndisponivel: {
    backgroundColor: "#F1F3F6",
  },

  dotIndisponivel: {
    backgroundColor: "#9BA6B5",
  },

  textoIndisponivel: {
    color: "#7D8A9D",
  },

  divisor: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 15,
  },

  // PRÓXIMO HORÁRIO
  agendaContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    gap: 11,
  },

  agendaIcone: {
    width: 43,
    height: 43,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  agendaInfo: {
    flex: 1,
  },

  agendaLabel: {
    fontSize: 11,
    color: COLORS.muted,
    marginBottom: 4,
  },

  agendaHorario: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.title,
  },

  horarioIndisponivel: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: "500",
  },

  // BOTÃO DE AGENDAMENTO
  botaoAgendar: {
    height: 45,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },

  botaoAgendarTexto: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700",
  },

  botaoDesabilitado: {
    backgroundColor: "#BAC5D4",
  },

  // ESTADO VAZIO
  estadoVazio: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 22,
    backgroundColor: COLORS.white,
    borderRadius: 22,
  },

  estadoVazioIcone: {
    width: 70,
    height: 70,
    borderRadius: 23,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  estadoVazioTitulo: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.title,
    textAlign: "center",
    marginBottom: 8,
  },

  estadoVazioTexto: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.muted,
    textAlign: "center",
    marginBottom: 19,
  },

  botaoLimparFiltros: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
  },

  botaoLimparTexto: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.primary,
  },

  // RODAPÉ
  rodapeInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 28,
  },

  rodapeTexto: {
    fontSize: 11,
    color: COLORS.muted,
    flexShrink: 1,
  },
});
