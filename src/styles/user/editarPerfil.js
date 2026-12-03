import { StyleSheet, Platform } from 'react-native';

export const cores = {
  marca: '#2B5443',
  marcaClara: '#3E8465',
  marcaFundo: '#EEF4F0',
  marcaBorda: '#E3EEE6',
  branco: '#FFFFFF',
  fundo: '#EFF0EE',
  textoForte: '#1D3329',
  texto: '#2F4439',
  textoSuave: '#6B7D73',
  placeholder: '#93A399',
  cinzaBorda: '#DCE2DD',
  cinzaFundo: '#EFF0EE',
  cinzaDesabilitado: '#93A399',
  vermelho: '#B54A4A',
  vermelhoFundo: '#FCE8E8',
  vermelhoBorda: '#F0C4C4',
  verde: '#2F6B50',
  verdeFundo: '#E3EEE6',
};

const sombraSuave = Platform.select({
  ios: {
    shadowColor: '#2B5443',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
  },
  android: { elevation: 3 },
});

export const styles = StyleSheet.create({
  /* ---------- Base ---------- */
  safe: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  flex: {
    flex: 1,
  },

  /* ---------- Cabeçalho ---------- */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 44 : 12,
    paddingBottom: 14,
    backgroundColor: cores.branco,
    borderBottomWidth: 1,
    borderBottomColor: cores.cinzaBorda,
  },
  botaoVoltar: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: cores.marcaFundo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoVoltarTexto: {
    fontSize: 28,
    lineHeight: 30,
    color: cores.marca,
    marginTop: -2,
  },
  headerTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: cores.textoForte,
  },
  headerEspaco: {
    width: 40,
  },

  /* ---------- Formulário ---------- */
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: cores.branco,
    borderRadius: 22,
    padding: 20,
    ...sombraSuave,
  },
  secaoTitulo: {
    fontSize: 13,
    fontWeight: '700',
    color: cores.marca,
    marginBottom: 16,
  },
  secaoTituloEspaco: {
    marginTop: 8,
  },
  grupo: {
    marginBottom: 18,
  },
  rotuloLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.texto,
  },
  selo: {
    fontSize: 11,
    fontWeight: '600',
    color: cores.textoSuave,
    backgroundColor: cores.cinzaFundo,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: cores.cinzaBorda,
    backgroundColor: cores.branco,
    paddingHorizontal: 16,
    fontSize: 15,
    color: cores.textoForte,
  },
  inputFocado: {
    borderColor: cores.marca,
    backgroundColor: cores.marcaFundo,
  },
  inputErro: {
    borderColor: cores.vermelho,
    backgroundColor: cores.vermelhoFundo,
  },
  inputDesabilitado: {
    backgroundColor: cores.cinzaFundo,
    borderColor: cores.cinzaBorda,
    color: cores.cinzaDesabilitado,
  },
  inputMultilinha: {
    height: 96,
    paddingTop: 14,
    textAlignVertical: 'top',
  },
  textoAjuda: {
    marginTop: 6,
    fontSize: 12,
    color: cores.textoSuave,
  },
  textoErro: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '500',
    color: cores.vermelho,
  },

  /* ---------- Seleção de sexo ---------- */
  opcoesLinha: {
    flexDirection: 'row',
  },
  opcao: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: cores.cinzaBorda,
    backgroundColor: cores.branco,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  opcaoUltima: {
    marginRight: 0,
  },
  opcaoAtiva: {
    borderColor: cores.marca,
    backgroundColor: cores.marcaFundo,
  },
  opcaoTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.textoSuave,
  },
  opcaoTextoAtivo: {
    color: cores.marca,
  },

  /* ---------- Feedback ---------- */
  mensagemSucesso: {
    marginTop: 18,
    padding: 14,
    borderRadius: 14,
    backgroundColor: cores.verdeFundo,
  },
  mensagemSucessoTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.verde,
    textAlign: 'center',
  },

  /* ---------- Botões ---------- */
  botaoSalvar: {
    marginTop: 24,
    height: 56,
    borderRadius: 18,
    backgroundColor: cores.marca,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: cores.marca,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 14,
      },
      android: { elevation: 6 },
    }),
  },
  botaoSalvarDesabilitado: {
    backgroundColor: cores.marcaClara,
  },
  botaoSalvarTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FBE3B8',
  },
  botaoCancelar: {
    marginTop: 10,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoCancelarTexto: {
    fontSize: 15,
    fontWeight: '600',
    color: cores.textoSuave,
  },
});