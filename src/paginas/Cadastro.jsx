import { StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Cadastro() {
  return (
    <SafeAreaView style={s.area}>
      <View style={s.pagina}>
        <Text style={s.titulo}>Cadastro</Text>
        <Text style={s.descricao}>Tela de cadastro do projeto.</Text>
        <TextInput placeholder="Nome" style={s.input} />
        <TextInput placeholder="E-mail" style={s.input} />
        <TextInput placeholder="Senha" secureTextEntry style={s.input} />
        <View style={s.botao}>
          <Text style={s.textoBotao}>Cadastrar e entrar</Text>
        </View>
        <View style={s.link}>
          <Text style={s.textoLink}>Voltar para o login</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  area: { flex: 1, backgroundColor: "#FFF" },
  pagina: { flex: 1, justifyContent: "center", padding: 22, gap: 14 },
  titulo: { color: "#111", fontSize: 32, fontWeight: "800" },
  descricao: { color: "#666", fontSize: 16, lineHeight: 23, marginBottom: 10 },
  input: { height: 52, paddingHorizontal: 16, borderWidth: 1, borderColor: "#DDD", borderRadius: 14, color: "#111" },
  botao: { alignItems: "center", paddingVertical: 15, borderRadius: 14, backgroundColor: "#111" },
  textoBotao: { color: "#FFF", fontWeight: "800" },
  link: { alignItems: "center", paddingVertical: 12 },
  textoLink: { color: "#111", fontWeight: "700" },
});
