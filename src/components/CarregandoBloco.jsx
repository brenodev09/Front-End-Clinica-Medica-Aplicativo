import { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, View } from 'react-native';

import { cores } from '../theme';

const logo = require('../../assets/logo.png');

/* Carregamento de uma área da tela (listas, detalhes): logo pulsando + mensagem.
   Para carregar a tela inteira, use <TelaCarregamento />. */
export default function CarregandoBloco({ mensagem = 'Carregando...', style }) {
  const pulso = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulso, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(pulso, { toValue: 0, duration: 700, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulso]);

  const escala = pulso.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1.06] });
  const opacidade = pulso.interpolate({ inputRange: [0, 1], outputRange: [0.65, 1] });

  return (
    <View style={[estilos.caixa, style]} accessibilityRole="progressbar" accessibilityLabel={mensagem}>
      <Animated.View style={{ opacity: opacidade, transform: [{ scale: escala }] }}>
        <Image source={logo} style={estilos.logo} resizeMode="contain" />
      </Animated.View>
      <Text style={estilos.texto}>{mensagem}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
  logo: { width: 64, height: 64 },
  texto: { marginTop: 12, fontSize: 14, color: cores.textoSuave },
});
