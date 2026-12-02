import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import { UserRound } from "lucide-react-native";

import { urlFotoMedico } from "../services/medicos";

export default function AvatarAgendaMedico({ foto, style, tamanhoIcone }) {
    const [fotoComErro, setFotoComErro] = useState(null);
    const uri = urlFotoMedico(foto);

    return (
        <View style={[style, styles.avatar]}>
            {uri && uri !== fotoComErro ? (
                <Image
                    key={uri}
                    source={{ uri }}
                    style={StyleSheet.absoluteFill}
                    contentFit="cover"
                    accessibilityLabel="Foto de perfil do médico"
                    onError={() => setFotoComErro(uri)}
                />
            ) : (
                <UserRound size={tamanhoIcone} color="#2563EB" />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    avatar: { overflow: "hidden" },
});
