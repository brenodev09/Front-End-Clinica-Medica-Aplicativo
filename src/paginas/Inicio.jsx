import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Inicio() {
  return (
    <SafeAreaView style={s.area}>
      <View style={s.pagina}>
        <Text style={s.titulo}>Início</Text>
        <Text style={s.descricao}>Tela inicial do projeto.</Text>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  area: { flex: 1, backgroundColor: "#FFF" },
  pagina: { flex: 1, padding: 22, gap: 18 },
  titulo: { marginTop: 24, color: "#111", fontSize: 32, fontWeight: "800" },
  descricao: { color: "#666", fontSize: 16, lineHeight: 23 },
});
