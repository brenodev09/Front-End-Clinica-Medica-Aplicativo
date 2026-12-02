import { Platform, StyleSheet } from "react-native";

export const cores = {
  branca: "#FFFFFF",
  primaria: "#1E6BFF",
  neutra: "#65748C",
  destaque: "#EAF2FF",
};

const centralizado = { alignItems: "center", justifyContent: "center" };
const larguraIndicador = 14;

export default StyleSheet.create({
  barra: {
    backgroundColor: cores.branca,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E8EDF4",
    paddingTop: 8,
    zIndex: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#0B3FA8",
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: { elevation: 8 },
      web: { boxShadow: "0 -4px 16px rgba(11, 63, 168, 0.08)" },
    }),
  },
  abas: {
    flexDirection: "row",
    alignSelf: "center",
    width: "100%",
    maxWidth: 720,
    paddingBottom: 8,
  },
  aba: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    gap: 2,
  },
  areaIcone: {
    ...centralizado,
    height: 46,
  },
  pill: {
    position: "absolute",
    width: 52,
    height: 34,
    borderRadius: 17,
    backgroundColor: cores.destaque,
  },
  iconeAtivo: {
    ...StyleSheet.absoluteFillObject,
  },
  destaque: {
    ...centralizado,
    transform: [{ translateY: -4 }],
  },
  halo: {
    position: "absolute",
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: cores.destaque,
  },
  circulo: {
    ...centralizado,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: cores.primaria,
  },
  rotulo: {
    maxWidth: "100%",
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  indicador: {
    position: "absolute",
    bottom: 0,
    start: 0,
    marginStart: -larguraIndicador / 2,
    width: larguraIndicador,
    height: 3,
    borderRadius: 2,
    backgroundColor: cores.primaria,
  },
});
