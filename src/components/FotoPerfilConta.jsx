import { useRef, useState } from "react";
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";

import { useAuth } from "../context/authContext";
import { api } from "../services/api";
import { prepararFotoPerfil } from "../utils/fotoPerfil";

export default function FotoPerfilConta({
  foto,
  iniciais,
  molduraStyle,
  avatarStyle,
  imagemStyle = avatarStyle,
  iniciaisStyle,
  cameraStyle,
}) {
  const { atualizarFoto } = useAuth();
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [fotoComErro, setFotoComErro] = useState(null);
  const enviandoRef = useRef(false);
  const uri = foto ? api.getUri({ url: foto }) : null;

  async function escolherFoto() {
    if (enviandoRef.current) return;
    setErro("");
    let asset;
    let iniciouEnvio = false;

    try {
      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (resultado.canceled) return;
      asset = resultado.assets[0];
      if (enviandoRef.current) return;

      iniciouEnvio = true;
      enviandoRef.current = true;
      setEnviando(true);

      const imagem = await prepararFotoPerfil(asset);
      const resposta = await atualizarFoto(imagem);
      if (!resposta.sucesso) setErro(resposta.mensagem);
    } catch (error) {
      const mensagem = error?.message ?? "";
      if (mensagem.startsWith("Foto: ")) setErro(mensagem.slice(6));
      else if (/permission|notallowed|access.denied/i.test([error?.code, mensagem].join(" "))) {
        setErro("Acesso à galeria negado. Verifique as permissões do aplicativo.");
      } else {
        setErro("Não foi possível preparar a foto. Tente escolher outra imagem.");
      }
    } finally {
      if (Platform.OS === "web" && asset?.uri?.startsWith("blob:")) URL.revokeObjectURL(asset.uri);
      if (iniciouEnvio) {
        enviandoRef.current = false;
        setEnviando(false);
      }
    }
  }

  return (
    <View style={styles.container}>
      <View style={molduraStyle}>
        {uri && uri !== fotoComErro ? (
          <Image
            key={uri}
            source={{ uri }}
            style={imagemStyle}
            contentFit="cover"
            accessibilityLabel="Foto de perfil"
            onError={() => setFotoComErro(uri)}
          />
        ) : (
          <View style={[avatarStyle, styles.iniciais]}>
            <Text style={iniciaisStyle}>{iniciais}</Text>
          </View>
        )}

        <Pressable
          style={cameraStyle ?? styles.camera}
          onPress={escolherFoto}
          disabled={enviando}
          accessibilityRole="button"
          accessibilityLabel="Alterar foto de perfil"
          accessibilityState={{ disabled: enviando, busy: enviando }}
          hitSlop={8}
        >
          {enviando
            ? <ActivityIndicator size="small" color="#2563EB" />
            : <Ionicons name="camera" size={15} color="#2563EB" />}
        </Pressable>
      </View>
      {erro ? <Text style={[styles.erro, molduraStyle && styles.erroPaciente]} accessibilityRole="alert">{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
  iniciais: { alignItems: "center", justifyContent: "center" },
  camera: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DBEAFE",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  erro: { marginTop: 8, color: "#B91C1C", textAlign: "center", fontSize: 13 },
  erroPaciente: { color: "#FFFFFF" },
});
