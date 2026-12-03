import React, { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { CalendarDays } from "lucide-react-native";
import { adicionarDias, hojeNaClinica } from "../../utils/datasAgendamento";

const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const marca = "#2B5443";
const marcaClara = "#E3EEE6";
const linha = { flexDirection: "row", alignItems: "center" };

function rotuloDaData(dataISO) {
  const hoje = hojeNaClinica();
  const data = new Date(`${dataISO}T00:00:00Z`);
  const dia = dataISO === hoje ? "Hoje" : dataISO === adicionarDias(hoje, 1) ? "Amanhã" : DIAS[data.getUTCDay()];
  return `${dia}, ${data.getUTCDate()} ${MESES[data.getUTCMonth()]}`;
}

export default function CartaoDisponibilidade({ grupo, onSelecionar }) {
  const { medico, data, horarios } = grupo;
  const [fotoComErro, setFotoComErro] = useState(null);
  const dataFormatada = rotuloDaData(data);
  const iniciais = medico.nome.replace(/^(Dr|Dra)\.?\s+/i, "").trim()
    .split(/\s+/).slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        {medico.foto && medico.foto !== fotoComErro ? (
          <Image source={{ uri: medico.foto }} style={styles.foto} onError={() => setFotoComErro(medico.foto)} />
        ) : (
          <View style={[styles.foto, styles.fotoIniciais]}>
            <Text style={styles.fotoIniciaisTexto}>{iniciais}</Text>
          </View>
        )}
        <View style={styles.cardInfo}>
          <Text style={styles.medicoNome} numberOfLines={1}>{medico.nome}</Text>
          <Text style={styles.medicoEspecialidade} numberOfLines={1}>{medico.especialidade}</Text>
        </View>
      </View>
      <View style={styles.cardData}>
        <CalendarDays size={16} color={marca} />
        <Text style={styles.cardDataTexto}>{dataFormatada}</Text>
      </View>
      <View style={styles.horarios}>
        {horarios.map((hora) => (
          <Pressable
            key={hora}
            style={({ pressed }) => [styles.horario, pressed && styles.pressionado]}
            onPress={() => onSelecionar(grupo, hora)}
            accessibilityRole="button"
            accessibilityLabel={`Agendar com ${medico.nome}, ${dataFormatada}, às ${hora}`}
          >
            <Text style={styles.horarioTexto}>{hora}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, gap: 12 },
  cardTopo: { ...linha, gap: 12 },
  cardInfo: { flex: 1 },
  foto: { width: 44, height: 44, borderRadius: 22 },
  fotoIniciais: { alignItems: "center", justifyContent: "center", backgroundColor: marcaClara },
  fotoIniciaisTexto: { color: marca, fontWeight: "700" },
  medicoNome: { color: "#1D3329", fontWeight: "700" },
  medicoEspecialidade: { color: "#6B7D73", marginTop: 2 },
  cardData: { ...linha, gap: 6 },
  cardDataTexto: { color: "#4F6158" },
  horarios: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  horario: { backgroundColor: marcaClara, borderRadius: 10, paddingVertical: 8, paddingHorizontal: 12 },
  horarioTexto: { color: "#2B5443", fontWeight: "600" },
  pressionado: { opacity: 0.75 },
});
