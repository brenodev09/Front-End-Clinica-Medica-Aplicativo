import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import { urlFotoMedico } from "../services/medicos";

export default function AvatarMedicoPaciente({ foto, style, children }) {
  const uri = urlFotoMedico(foto);
  const [fotoComErro, setFotoComErro] = useState(null);

  return (
    <View style={[style, styles.recorte]}>
      {uri && uri !== fotoComErro ? (
        <Image
          key={uri}
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessibilityLabel="Foto de perfil do médico"
          onError={() => setFotoComErro(uri)}
        />
      ) : children}
    </View>
  );
}

const styles = StyleSheet.create({ recorte: { overflow: "hidden" } });
