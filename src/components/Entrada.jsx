import Animated, { FadeInDown } from 'react-native-reanimated';

/* Entrada suave de um bloco da tela (sobe e aparece).
   Use `ordem` para escalonar blocos: ordem 0, 1, 2... */
export default function Entrada({ ordem = 0, children, style }) {
  return (
    <Animated.View
      entering={FadeInDown.delay(ordem * 70).duration(420).springify().damping(18)}
      style={style}
    >
      {children}
    </Animated.View>
  );
}
