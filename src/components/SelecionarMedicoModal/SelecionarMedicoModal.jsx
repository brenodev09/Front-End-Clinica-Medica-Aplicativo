import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowRight, Search, Stethoscope, UserRound, X } from "lucide-react-native";
import { listarMedicosPorEspecialidade } from "../../services/medicos";
import styles, { cores } from "./styles";

const TODOS = "todos";
const ordenarNome = new Intl.Collator("pt-BR", { sensitivity: "base" }).compare;
const normalizar = (texto) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function CardMedico({ medico, onSelecionar }) {
  const [fotoComErro, setFotoComErro] = useState(null);

  return (
    <View style={styles.card}>
      <View style={styles.perfil}>
        <View style={styles.avatar}>
          {medico.foto && medico.foto !== fotoComErro ? (
            <Image
              source={{ uri: medico.foto }}
              style={styles.foto}
              onError={() => setFotoComErro(medico.foto)}
            />
          ) : (
            <UserRound size={24} color={cores.marca} />
          )}
        </View>
        <View style={styles.dados}>
          <Text style={styles.nome}>{medico.nome}</Text>
          <Text style={styles.especialidade}>{medico.especialidade}</Text>
          {medico.crm ? <Text style={styles.crm}>CRM {medico.crm}</Text> : null}
        </View>
      </View>
      <Pressable
        style={({ pressed }) => [styles.selecionar, pressed && styles.pressionado]}
        accessibilityRole="button"
        accessibilityLabel={`Selecionar médico: ${medico.nome}`}
        onPress={onSelecionar}
      >
        <Text style={styles.acaoTexto}>Selecionar médico</Text>
        <ArrowRight size={16} color={cores.marca} />
      </Pressable>
    </View>
  );
}

function FiltroEspecialidade({ nome, selecionado, onPress }) {
  return (
    <Pressable
      style={[styles.chip, selecionado && styles.chipAtivo]}
      accessibilityRole="button"
      accessibilityState={{ selected: selecionado }}
      onPress={onPress}
    >
      <Text style={[styles.chipTexto, selecionado && styles.chipTextoAtivo]}>{nome}</Text>
    </Pressable>
  );
}

export default function SelecionarMedicoModal({
  especialidades,
  carregandoEspecialidades,
  erroEspecialidades,
  onFechar,
  onSelecionar,
}) {
  const { height } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState(TODOS);
  const [medicos, setMedicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [tentativa, setTentativa] = useState(0);
  const progresso = useRef(new Animated.Value(0)).current;
  const arraste = useRef(new Animated.Value(0)).current;
  const fechando = useRef(false);

  useEffect(() => {
    if (carregandoEspecialidades || erroEspecialidades) return;

    const controller = new AbortController();
    const { signal } = controller;
    setCarregando(true);
    setErro(false);

    async function carregar() {
      try {
        const grupos = await Promise.all(
          especialidades.map(async (especialidade) => {
            const lista = await listarMedicosPorEspecialidade(especialidade.id, { signal });
            return lista.map((medico) => ({ medico, especialidade }));
          })
        );
        if (signal.aborted) return;
        setMedicos(grupos.flat().sort((a, b) => ordenarNome(a.medico.nome, b.medico.nome)));
        setCarregando(false);
      } catch {
        if (signal.aborted) return;
        setErro(true);
        setCarregando(false);
        controller.abort();
      }
    }

    carregar();
    return () => controller.abort();
  }, [especialidades, carregandoEspecialidades, erroEspecialidades, tentativa]);

  const especialidadesOrdenadas = useMemo(
    () => [...especialidades].sort((a, b) => ordenarNome(a.nome, b.nome)),
    [especialidades]
  );
  const filtroAtivo = especialidades.some(({ id }) => id === filtro) ? filtro : TODOS;
  const medicosFiltrados = useMemo(() => {
    const termo = normalizar(busca.trim());
    return medicos.filter(({ medico, especialidade }) =>
      (filtroAtivo === TODOS || especialidade.id === filtroAtivo) &&
      normalizar(medico.nome).includes(termo)
    );
  }, [medicos, busca, filtroAtivo]);

  useEffect(() => {
    Animated.timing(progresso, {
      toValue: 1,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    return () => {
      progresso.stopAnimation();
      arraste.stopAnimation();
    };
  }, [progresso, arraste]);

  const fechar = useCallback((selecionado) => {
    if (fechando.current) return;
    fechando.current = true;
    Animated.timing(progresso, {
      toValue: 0,
      duration: 220,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (!finished) return;
      Keyboard.dismiss();
      onFechar();
      if (selecionado) onSelecionar(selecionado.medico, selecionado.especialidade);
    });
  }, [onFechar, onSelecionar, progresso]);

  const gesto = useMemo(() => {
    const voltar = () => {
      if (fechando.current) return;
      Animated.spring(arraste, { toValue: 0, overshootClamping: true, useNativeDriver: true }).start();
    };

    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        !fechando.current && dy > 6 && dy > Math.abs(dx),
      onPanResponderMove: (_, { dy }) => arraste.setValue(Math.max(0, dy)),
      onPanResponderRelease: (_, { dy, vy }) => {
        if (dy > 100 || (dy > 25 && vy > 0.7)) fechar();
        else voltar();
      },
      onPanResponderTerminate: voltar,
    });
  }, [arraste, fechar]);

  const deslize = progresso.interpolate({ inputRange: [0, 1], outputRange: [height, 0] });
  const falhou = erroEspecialidades || erro;
  const aguardando = carregandoEspecialidades || carregando;
  const total = medicosFiltrados.length;

  return (
    <Modal visible transparent animationType="none" onRequestClose={() => fechar()}>
      <View style={styles.raiz}>
        <Animated.View style={[styles.fundo, { opacity: progresso }]}>
          <Pressable style={styles.raiz} onPress={() => fechar()} accessible={false} />
        </Animated.View>
        <KeyboardAvoidingView
          pointerEvents="box-none"
          style={styles.posicionamento}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <Animated.View
            accessibilityViewIsModal
            style={[styles.painel, { paddingBottom: Math.max(bottom, 12), transform: [{ translateY: Animated.add(deslize, arraste) }] }]}
          >
            <View style={styles.alcaArea} {...gesto.panHandlers}>
              <View style={styles.alca} />
            </View>
            <View style={styles.cabecalho}>
              <View style={styles.dados}>
                <Text style={styles.titulo} accessibilityRole="header">Escolher médico</Text>
                <Text style={styles.subtitulo}>Encontre o profissional ideal para você.</Text>
              </View>
              <Pressable style={styles.fechar} onPress={() => fechar()} accessibilityRole="button" accessibilityLabel="Fechar seleção de médicos">
                <X size={20} color={cores.secundaria} />
              </Pressable>
            </View>
            <View style={styles.busca}>
              <Search size={19} color={cores.secundaria} />
              <TextInput
                style={styles.buscaInput}
                value={busca}
                onChangeText={setBusca}
                accessibilityLabel="Buscar por nome do médico"
                placeholder="Buscar por nome do médico"
                placeholderTextColor={cores.secundaria}
                returnKeyType="search"
                autoCorrect={false}
              />
              {busca.length > 0 && (
                <Pressable onPress={() => setBusca("")} hitSlop={8} accessibilityRole="button" accessibilityLabel="Limpar busca">
                  <X size={18} color={cores.secundaria} />
                </Pressable>
              )}
            </View>
            {falhou ? (
              <View style={styles.estado}>
                <Text style={styles.estadoTexto}>
                  {erroEspecialidades ? "Não foi possível carregar as especialidades." : "Não foi possível carregar os médicos."}
                </Text>
                {!erroEspecialidades && (
                  <Pressable onPress={() => setTentativa((valor) => valor + 1)} accessibilityRole="button" style={styles.selecionar}>
                    <Text style={styles.acaoTexto}>Tentar novamente</Text>
                  </Pressable>
                )}
              </View>
            ) : aguardando ? (
              <ActivityIndicator style={styles.estado} color={cores.marca} accessibilityLabel="Carregando médicos" />
            ) : (
              <FlatList
                data={medicosFiltrados}
                keyExtractor={({ medico }) => String(medico.id)}
                renderItem={({ item }) => <CardMedico medico={item.medico} onSelecionar={() => fechar(item)} />}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                contentContainerStyle={styles.lista}
                ListHeaderComponent={
                  <View>
                    <View style={styles.filtroTitulo}>
                      <Stethoscope size={16} color={cores.marca} />
                      <Text style={styles.filtroTexto}>Especialidade</Text>
                    </View>
                    <ScrollView horizontal keyboardShouldPersistTaps="handled" showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
                      <FiltroEspecialidade nome="Todos" selecionado={filtroAtivo === TODOS} onPress={() => setFiltro(TODOS)} />
                      {especialidadesOrdenadas.map(({ id, nome }) => (
                        <FiltroEspecialidade key={id} nome={nome} selecionado={filtroAtivo === id} onPress={() => setFiltro(id)} />
                      ))}
                    </ScrollView>
                    <Text style={styles.contador} accessibilityLiveRegion="polite">
                      {total === 1 ? "1 profissional encontrado" : `${total} profissionais encontrados`}
                    </Text>
                  </View>
                }
                ListEmptyComponent={
                  <Text style={styles.estadoTexto}>
                    {medicos.length ? "Nenhum médico encontrado para a busca ou especialidade." : "Nenhum médico disponível para agendamento."}
                  </Text>
                }
              />
            )}
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}
