import { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StatusBar, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { cores } from '../theme';

const logo = require('../../assets/logo.png');

/* Ondas finas decorativas (topo e rodapé), como no design do Figma */
function Ondas({ largura = 440, posicao }) {
  const linhas = posicao === 'topo'
    ? ['M0 104 C120 100 220 140 440 96', 'M0 134 C140 122 260 170 440 126', 'M0 164 C150 150 280 200 440 156']
    : ['M0 790 C140 778 300 820 440 786', 'M0 822 C160 806 310 850 440 818'];
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 440 956"
      preserveAspectRatio="xMidYMid slice"
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
    >
      {linhas.map((d) => (
        <Path key={d} d={d} stroke={cores.dourado} strokeOpacity={0.4} strokeWidth={1} fill="none" />
      ))}
    </Svg>
  );
}

/* Tela de carregamento do Acolhe.
   Use na abertura do app e entre páginas quando algo demora mais. */
export default function TelaCarregamento({ mensagem = 'Carregando...' }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, {
        toValue: 1,
        duration: 1600,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: false,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);

  // barra dourada que corre pelo trilho (indeterminada)
  const esquerda = anim.interpolate({ inputRange: [0, 1], outputRange: ['-35%', '100%'] });

  return (
    <View style={estilos.tela} accessibilityRole="progressbar" accessibilityLabel={mensagem}>
      <StatusBar barStyle="light-content" backgroundColor={cores.verde} />
      <Ondas posicao="topo" />
      <Ondas posicao="rodape" />

      <View style={estilos.centro}>
        <Image source={logo} style={estilos.logo} resizeMode="contain" />
        <Text style={estilos.nome}>Acolhe</Text>
        <Text style={estilos.slogan}>cuidado que abraça</Text>
      </View>

      <View style={estilos.rodape}>
        <View style={estilos.trilho}>
          <Animated.View style={[estilos.barra, { left: esquerda }]} />
        </View>
        <Text style={estilos.mensagem}>{mensagem}</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.verde },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 40 },
  logo: { width: 180, height: 180 },
  nome: {
    marginTop: 28,
    fontSize: 44,
    fontWeight: '700',
    color: cores.creme,
    letterSpacing: -0.5,
  },
  slogan: { marginTop: 10, fontSize: 17, color: cores.verdeClaro },
  rodape: { alignItems: 'center', paddingBottom: 64 },
  trilho: {
    width: '64%',
    maxWidth: 280,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: cores.verdeMedio,
  },
  barra: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: '40%',
    borderRadius: 3,
    backgroundColor: cores.dourado,
  },
  mensagem: { marginTop: 12, fontSize: 14, color: cores.branco },
});
