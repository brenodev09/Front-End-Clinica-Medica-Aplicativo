import { useEffect, useState } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cores } from '../../theme';

const ALTURA_ABA = 52;
const PADDING = 6;
const MOLA = { damping: 17, stiffness: 100, mass: 0.9 };

/* Uma aba: a largura, o rótulo e a troca de cor do ícone acompanham o
   "peso" da aba (1 = ativa, 0 = inativa), então tudo desliza junto. */
function Aba({ item, indice, ativo, u, e, onPress, onLongPress }) {
  const Icone = item.Icone;
  const escala = useSharedValue(1);

  const estiloAba = useAnimatedStyle(() => {
    const peso = Math.max(0, 1 - Math.abs(ativo.value - indice));
    return { width: u + e * peso, transform: [{ scale: escala.value }] };
  });
  const estiloIconeAtivo = useAnimatedStyle(() => ({
    opacity: Math.max(0, 1 - Math.abs(ativo.value - indice)),
  }));
  const estiloIconeInativo = useAnimatedStyle(() => ({
    opacity: Math.min(1, Math.abs(ativo.value - indice)),
  }));
  return (
    <Animated.View style={[estilos.aba, estiloAba]}>
      <Pressable
        accessibilityRole="tab"
        accessibilityLabel={item.rotulo}
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={() => {
          escala.value = withTiming(0.92, { duration: 90 });
        }}
        onPressOut={() => {
          escala.value = withSpring(1, MOLA);
        }}
        style={estilos.toque}
      >
        <View style={estilos.icone}>
          <Animated.View style={[StyleSheet.absoluteFill, estilos.centro, estiloIconeInativo]}>
            <Icone size={24} color={cores.verde} />
          </Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, estilos.centro, estiloIconeAtivo]}>
            <Icone size={24} color={cores.creme} />
          </Animated.View>
        </View>

      </Pressable>
    </Animated.View>
  );
}

/* Barra de navegação inferior do Acolhe: pílula branca com um indicador
   verde que desliza até a aba escolhida, vibração leve e some com o teclado. */
export default function BarraFlutuante({ itens, indiceAtivo, onSelecionar, onLongPress }) {
  const insets = useSafeAreaInsets();
  const [largura, setLargura] = useState(0);
  const [tecladoAberto, setTecladoAberto] = useState(false);
  const ativo = useSharedValue(Math.max(indiceAtivo, 0));

  useEffect(() => {
    ativo.value = withSpring(Math.max(indiceAtivo, 0), MOLA);
  }, [indiceAtivo, ativo]);

  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const abre = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', () => setTecladoAberto(true));
    const fecha = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setTecladoAberto(false));
    return () => {
      abre.remove();
      fecha.remove();
    };
  }, []);

  const interna = Math.max(0, largura - PADDING * 2);
  const u = itens.length > 0 ? interna / itens.length : 0;
  const e = 0;

  const estiloIndicador = useAnimatedStyle(() => ({
    transform: [{ translateX: ativo.value * u }],
  }));

  function selecionar(item, i) {
    if (i !== indiceAtivo && Platform.OS !== 'web') {
      Haptics.selectionAsync().catch(() => {});
    }
    onSelecionar(item, i);
  }

  if (tecladoAberto) return null;

  return (
    <View style={[estilos.area, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View
        style={estilos.pilula}
        role="tablist"
        onLayout={(ev) => setLargura(ev.nativeEvent.layout.width)}
      >
        {largura > 0 && (
          <>
            <Animated.View
              pointerEvents="none"
              style={[estilos.indicador, { width: u + e }, estiloIndicador]}
            />
            <View style={estilos.linha}>
              {itens.map((item, i) => (
                <Aba
                  key={item.chave}
                  item={item}
                  indice={i}
                  ativo={ativo}
                  u={u}
                  e={e}
                  onPress={() => selecionar(item, i)}
                  onLongPress={onLongPress ? () => onLongPress(item, i) : undefined}
                />
              ))}
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  area: {
    paddingTop: 8,
    paddingHorizontal: 16,
    backgroundColor: cores.fundo,
  },
  pilula: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 520,
    minHeight: ALTURA_ABA + PADDING * 2,
    padding: PADDING,
    borderRadius: 34,
    backgroundColor: cores.branco,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: cores.borda,
    ...Platform.select({
      ios: {
        shadowColor: cores.verdeProfundo,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 14,
      },
      android: { elevation: 8 },
      web: { boxShadow: '0 4px 18px rgba(31, 63, 50, 0.14)' },
    }),
  },
  indicador: {
    position: 'absolute',
    top: PADDING,
    left: PADDING,
    height: ALTURA_ABA,
    borderRadius: ALTURA_ABA / 2,
    backgroundColor: cores.verde,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aba: {
    height: ALTURA_ABA,
  },
  toque: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: ALTURA_ABA / 2,
  },
  icone: {
    width: 24,
    height: 24,
  },
  centro: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
