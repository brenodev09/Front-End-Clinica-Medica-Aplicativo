import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';

import TelaCarregamento from './TelaCarregamento';

/* Exibe a tela de carregamento por cima do app e some com um fade suave.
   Entra na hora (cobre a troca de telas) e sai em ~450 ms. */
export default function SplashOverlay({ visivel, mensagem }) {
  const opacidade = useRef(new Animated.Value(visivel ? 1 : 0)).current;
  const [montado, setMontado] = useState(visivel);
  const ultimaMensagem = useRef(mensagem);
  if (mensagem) ultimaMensagem.current = mensagem;

  useEffect(() => {
    if (visivel) {
      setMontado(true);
      opacidade.setValue(1);
      return undefined;
    }
    const animacao = Animated.timing(opacidade, {
      toValue: 0,
      duration: 450,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    });
    animacao.start(({ finished }) => finished && setMontado(false));
    return () => animacao.stop();
  }, [visivel, opacidade]);

  if (!montado) return null;

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, { opacity: opacidade, zIndex: 999, elevation: 999 }]}
      pointerEvents={visivel ? 'auto' : 'none'}
    >
      <TelaCarregamento mensagem={ultimaMensagem.current || 'Carregando...'} />
    </Animated.View>
  );
}
