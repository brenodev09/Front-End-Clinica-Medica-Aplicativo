import { useEffect } from "react";
import { Pressable, View } from "react-native";
import { CommonActions, useLocale } from "@react-navigation/native";
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import styles, { cores } from "./BarraAbasPacienteStyles";

const transicao = { duration: 240, easing: Easing.out(Easing.cubic) };

function ItemAba({ ativo, destaque, Icone, rotulo, onPress, onLongPress, options }) {
  const selecao = useSharedValue(ativo ? 1 : 0);
  const pressao = useSharedValue(1);

  useEffect(() => {
    selecao.value = withTiming(ativo ? 1 : 0, transicao);
  }, [ativo, selecao]);

  const estiloFundo = useAnimatedStyle(() => ({
    opacity: selecao.value,
    transform: [{ scale: 0.85 + 0.15 * selecao.value }],
  }));
  const estiloIcone = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + 0.08 * selecao.value }],
  }));
  const estiloCirculo = useAnimatedStyle(() => ({
    transform: [{ scale: pressao.value }],
  }));
  const estiloCorIcone = useAnimatedStyle(() => ({ opacity: selecao.value }));
  const estiloRotulo = useAnimatedStyle(() => ({
    color: interpolateColor(selecao.value, [0, 1], [cores.neutra, cores.primaria]),
  }));

  return (
    <Pressable
      accessibilityRole="tab"
      aria-selected={ativo}
      accessibilityLabel={options.tabBarAccessibilityLabel ?? rotulo}
      testID={options.tabBarButtonTestID}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={destaque ? () => {
        pressao.value = withTiming(0.92, { ...transicao, duration: 200 });
      } : undefined}
      onPressOut={destaque ? () => {
        pressao.value = withTiming(1, transicao);
      } : undefined}
      style={styles.aba}
    >
      <View style={styles.areaIcone} pointerEvents="none">
        {destaque ? (
          <View style={styles.destaque}>
            <Animated.View style={[styles.halo, estiloFundo]} />
            <Animated.View style={[styles.circulo, estiloCirculo]}>
              <Animated.View style={estiloIcone}>
                <Icone size={24} strokeWidth={2.2} color={cores.branca} />
              </Animated.View>
            </Animated.View>
          </View>
        ) : (
          <>
            <Animated.View style={[styles.pill, estiloFundo]} />
            <Animated.View style={estiloIcone}>
              <Icone size={22} strokeWidth={2.1} color={cores.neutra} />
              <Animated.View style={[styles.iconeAtivo, estiloCorIcone]}>
                <Icone size={22} strokeWidth={2.1} color={cores.primaria} />
              </Animated.View>
            </Animated.View>
          </>
        )}
      </View>
      <Animated.Text numberOfLines={1} style={[styles.rotulo, estiloRotulo]}>
        {rotulo}
      </Animated.Text>
    </Pressable>
  );
}

export default function BarraAbasPaciente({ state, descriptors, navigation, insets, visuais }) {
  const { index, routes } = state;
  const { direction } = useLocale();
  const posicao = useSharedValue(index);
  const largura = useSharedValue(0);

  useEffect(() => {
    posicao.value = withTiming(index, transicao);
  }, [index, posicao]);

  const quantidadeAbas = routes.length;
  const sentido = direction === "rtl" ? -1 : 1;
  const estiloIndicador = useAnimatedStyle(() => ({
    opacity: largura.value > 0 ? 1 : 0,
    transform: [{ translateX: sentido * (posicao.value + 0.5) * largura.value / quantidadeAbas }],
  }));

  return (
    <View
      style={[
        styles.barra,
        {
          paddingBottom: Math.max(insets.bottom, 10),
          paddingLeft: insets.left + 12,
          paddingRight: insets.right + 12,
        },
      ]}
    >
      <View
        role="tablist"
        style={styles.abas}
        onLayout={({ nativeEvent }) => { largura.value = nativeEvent.layout.width; }}
      >
        {routes.map((route, i) => {
          const ativo = i === index;
          const { options } = descriptors[route.key];

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
              data: {
                behavior: {
                  scrollToTop: ativo && options.tabBarRepeatedPressBehavior?.scrollToTop !== false,
                  popToTop: ativo && options.tabBarRepeatedPressBehavior?.popToTop !== false,
                },
              },
            });

            if (!ativo && !event.defaultPrevented) {
              navigation.dispatch({
                ...CommonActions.navigate(route.name, route.params),
                target: state.key,
              });
            }
          };

          return (
            <ItemAba
              key={route.key}
              {...visuais[route.name]}
              ativo={ativo}
              rotulo={options.title ?? route.name}
              options={options}
              onPress={onPress}
              onLongPress={() => navigation.emit({ type: "tabLongPress", target: route.key })}
            />
          );
        })}
        <Animated.View pointerEvents="none" style={[styles.indicador, estiloIndicador]} />
      </View>
    </View>
  );
}
