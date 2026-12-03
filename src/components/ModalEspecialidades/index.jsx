import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  FlatList,
  Image,
  Modal,
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronRight, Stethoscope, X } from "lucide-react-native";
import { especialidadeEstaAtiva } from "../../hooks/useEspecialidadesAtivas";
import { api } from "../../services/api";
import { obterIconeEspecialidade } from "../../utils/iconsEspecialidades";
import styles, { marca } from "./styles";

function LinhaEspecialidade({ item, onSelecionar }) {
  const ativa = especialidadeEstaAtiva(item);
  const uri = item.imagem ? api.getUri({ url: item.imagem }) : null;
  const [imagemComErro, setImagemComErro] = useState(null);
  const Icone = obterIconeEspecialidade(item.nome) || Stethoscope;

  return (
    <Pressable
      style={({ pressed }) => [styles.linha, pressed && styles.linhaPressionada]}
      accessibilityRole="button"
      accessibilityState={{ disabled: !ativa }}
      disabled={!ativa}
      onPress={() => onSelecionar(item)}
    >
      <View style={styles.icone}>
        {uri && uri !== imagemComErro ? (
          <Image source={{ uri }} style={styles.imagem} onError={() => setImagemComErro(uri)} />
        ) : (
          <Icone size={22} color={marca} strokeWidth={2} />
        )}
      </View>
      <View style={styles.textos}>
        <Text style={styles.nome}>{item.nome}</Text>
        {!ativa && <Text style={styles.indisponivel}>Indisponível para agendamento</Text>}
      </View>
      {ativa && <ChevronRight color={marca} size={19} />}
    </Pressable>
  );
}

export default function ModalEspecialidades({ especialidades, carregando, erro, onFechar, onSelecionar }) {
  const { height } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  const alturaMaxima = height * 0.72;
  const progresso = useRef(new Animated.Value(0)).current;
  const animacaoAtual = useRef(null);
  const fechando = useRef(false);

  useEffect(() => {
    animacaoAtual.current = Animated.timing(progresso, {
      toValue: 1,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animacaoAtual.current.start();

    return () => animacaoAtual.current?.stop();
  }, [progresso]);

  function fechar(especialidade) {
    if (fechando.current) return;
    fechando.current = true;
    animacaoAtual.current = Animated.timing(progresso, {
      toValue: 0,
      duration: 220,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    });
    animacaoAtual.current.start(({ finished }) => {
      if (!finished) return;
      onFechar();
      if (especialidade) onSelecionar(especialidade);
    });
  }

  const deslocamento = progresso.interpolate({
    inputRange: [0, 1],
    outputRange: [alturaMaxima, 0],
  });

  return (
    <Modal transparent visible animationType="none" onRequestClose={() => fechar()}>
      <View style={styles.raiz}>
        <Animated.View style={[styles.fundo, { opacity: progresso }]}>
          <Pressable
            style={styles.areaFechar}
            onPress={() => fechar()}
            accessible={false}
          />
        </Animated.View>
        <Animated.View
          accessibilityViewIsModal
          style={[
            styles.painel,
            { maxHeight: alturaMaxima, paddingBottom: Math.max(bottom, 12), transform: [{ translateY: deslocamento }] },
          ]}
        >
          <View style={styles.cabecalho}>
            <Text style={styles.titulo} accessibilityRole="header">Especialidades</Text>
            <Pressable
              style={styles.botaoFechar}
              onPress={() => fechar()}
              accessibilityRole="button"
              accessibilityLabel="Fechar especialidades"
            >
              <X size={22} color={marca} />
            </Pressable>
          </View>
          {carregando ? (
            <ActivityIndicator color={marca} style={styles.estado} accessibilityLabel="Carregando especialidades" />
          ) : erro ? (
            <Text style={styles.estado} accessibilityLiveRegion="polite">
              Não foi possível carregar as especialidades.
            </Text>
          ) : (
            <FlatList
              style={styles.lista}
              data={especialidades}
              keyExtractor={({ id }) => String(id)}
              renderItem={({ item }) => <LinhaEspecialidade item={item} onSelecionar={fechar} />}
              ListEmptyComponent={<Text style={styles.estado}>Nenhuma especialidade cadastrada.</Text>}
            />
          )}
        </Animated.View>
      </View>
    </Modal>
  );
}
