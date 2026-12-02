import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';

import { prepararFotoMedico } from '../services/medicos';

function Avatar({ uri }) {
  const [indisponivel, setIndisponivel] = useState(false);

  return (
    <View style={styles.avatar}>
      <Ionicons name="person-outline" size={38} color="#2563EB" />
      {uri && !indisponivel && (
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessibilityLabel="Foto de perfil do médico"
          onError={() => setIndisponivel(true)}
        />
      )}
    </View>
  );
}

function liberarPrevia(uri) {
  if (Platform.OS === 'web' && uri?.startsWith('blob:')) URL.revokeObjectURL(uri);
}

export default function FotoPerfilMedico({
  fotoAtual,
  fotoNova,
  onFotoNova,
  processando,
  onProcessando,
  disabled,
}) {
  const [erro, setErro] = useState('');
  const selecao = useRef(0);
  const uri = fotoNova?.uri;

  useEffect(() => () => { selecao.current += 1; }, []);
  useEffect(() => () => liberarPrevia(uri), [uri]);

  async function selecionarFoto() {
    const tentativa = ++selecao.current;
    setErro('');
    // No navegador, alguns diálogos não notificam o cancelamento.
    if (Platform.OS !== 'web') onProcessando(true);

    let asset;
    try {
      // O seletor do sistema concede acesso ao arquivo escolhido.
      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 1,
      });
      if (resultado.canceled) return;

      asset = resultado.assets[0];
      if (selecao.current !== tentativa) return;
      onProcessando(true);
      const foto = await prepararFotoMedico(asset);
      if (selecao.current !== tentativa) return;
      onFotoNova(foto);
      asset = null; // A prévia é liberada ao trocar a foto ou sair da tela.
    } catch (error) {
      if (selecao.current !== tentativa) return;
      const semPermissao = /permission|access.denied|notallowed/i.test(
        [error?.name, error?.code, error?.message].join(' ')
      );
      setErro(semPermissao
        ? 'Acesso à galeria negado. Verifique as permissões do aplicativo.'
        : error?.message?.startsWith('Foto:')
          ? error.message.slice(6)
          : 'Não foi possível abrir a imagem. Tente escolher outra foto.'
      );
    } finally {
      liberarPrevia(asset?.uri);
      if (selecao.current === tentativa) onProcessando(false);
    }
  }

  const previa = uri || fotoAtual;
  const bloqueado = disabled || processando;

  return (
    <View style={styles.container}>
      <View>
        <Avatar key={previa} uri={previa} />
        <TouchableOpacity
          style={[styles.camera, bloqueado && styles.desabilitado]}
          onPress={selecionarFoto}
          disabled={bloqueado}
          activeOpacity={0.8}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={previa ? 'Substituir foto de perfil' : 'Selecionar foto de perfil'}
          accessibilityState={{ disabled: bloqueado, busy: processando }}
        >
          {processando
            ? <ActivityIndicator size="small" color="#FFFFFF" />
            : <Ionicons name="camera" size={17} color="#FFFFFF" />}
        </TouchableOpacity>
      </View>
      <Text style={styles.legenda}>{processando ? 'Preparando foto…' : 'Foto de perfil (opcional)'}</Text>
      {erro ? <Text style={styles.erro} accessibilityRole="alert">{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginBottom: 26, gap: 8 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#D7E5FF',
    backgroundColor: '#EAF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  camera: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: '#F8FAFC',
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  desabilitado: { opacity: 0.6 },
  legenda: { color: '#475569', fontSize: 13, fontWeight: '600' },
  erro: { color: '#B91C1C', fontSize: 13, textAlign: 'center' },
});
