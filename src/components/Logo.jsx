import { Image, Text, View } from 'react-native';

import { cores } from '../theme';

const logo = require('../../assets/logo.png');

/* Logo oficial do Acolhe (círculo com coração acolhedor).
   Use `comNome` para exibir o nome ao lado, ideal para topos de tela. */
export default function Logo({ tamanho = 44, comNome = false, corNome = cores.creme, style }) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>
      <Image
        source={logo}
        style={{ width: tamanho, height: tamanho }}
        resizeMode="contain"
        accessibilityLabel="Logo do Acolhe"
      />
      {comNome ? (
        <Text
          style={{
            marginLeft: 10,
            fontSize: Math.round(tamanho * 0.5),
            fontWeight: '700',
            color: corNome,
            letterSpacing: -0.3,
          }}
        >
          Acolhe
        </Text>
      ) : null}
    </View>
  );
}
