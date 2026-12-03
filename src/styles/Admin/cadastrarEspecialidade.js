import { StyleSheet, Platform, StatusBar } from 'react-native';

export const cores = {
  marca: '#2B5443',
  marcaClara: '#E3EEE6',
  marcaFundo: '#EEF4F0',
  fundo: '#EFF0EE',
  fundoSuave: '#EFF0EE',
  branco: '#FFFFFF',
  textoForte: '#1D3329',
  texto: '#2F4439',
  textoSuave: '#6B7D73',
  placeholder: '#93A399',
  borda: '#DCE2DD',
  cinza: '#93A399',
  cinzaFundo: '#DCE2DD',
  verde: '#2F6B50',
  vermelho: '#B54A4A',
  vermelhoFundo: '#FCE8E8',
};

const sombraSuave = Platform.select({
  ios: {
    shadowColor: '#2B5443',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
  },
  android: { elevation: 2 },
});

const sombraMarca = Platform.select({
  ios: {
    shadowColor: cores.marca,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
  },
  android: { elevation: 5 },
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
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },

  /* ---------- Cabeçalho ---------- */
  cabecalho: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 12,
  },
  botaoVoltar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: cores.branco,
    borderWidth: 1,
    borderColor: cores.borda,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    marginTop: 20,
    fontSize: 26,
    fontWeight: '800',
    color: cores.textoForte,
  },
  descricao: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: cores.textoSuave,
  },

  /* ---------- Formulário ---------- */
  card: {
    marginTop: 22,
    padding: 18,
    backgroundColor: cores.branco,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: cores.borda,
    ...sombraSuave,
  },
  grupo: {
    marginBottom: 20,
  },
  grupoUltimo: {
    marginBottom: 0,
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
  asterisco: {
    color: cores.vermelho,
  },
  selo: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8,
    overflow: 'hidden',
    fontSize: 11,
    fontWeight: '600',
    color: cores.textoSuave,
    backgroundColor: cores.cinzaFundo,
  },
  input: {
    height: 52,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: cores.borda,
    backgroundColor: cores.branco,
    fontSize: 15,
    color: cores.textoForte,
  },
  inputMultilinha: {
    height: 112,
    paddingTop: 14,
    textAlignVertical: 'top',
  },
  inputFocado: {
    borderColor: cores.marca,
    backgroundColor: cores.marcaFundo,
  },
  inputErro: {
    borderColor: cores.vermelho,
    backgroundColor: cores.vermelhoFundo,
  },
  contador: {
    marginTop: 6,
    fontSize: 12,
    textAlign: 'right',
    color: cores.textoSuave,
  },
  textoErro: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '500',
    color: cores.vermelho,
  },

  /* ---------- Imagem ---------- */
  imagemLinha: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  previa: {
    width: 96,
    height: 96,
    borderRadius: 20,
  },
  previaVazia: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.marcaFundo,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: cores.marcaClara,
  },
  imagemAcoes: {
    flex: 1,
    marginLeft: 14,
  },
  imagemDica: {
    marginBottom: 10,
    fontSize: 13,
    lineHeight: 18,
    color: cores.textoSuave,
  },
  botaoImagem: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    height: 42,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: cores.marcaClara,
    backgroundColor: cores.marcaFundo,
  },
  botaoImagemTexto: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.marca,
  },
  botaoRemover: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    marginTop: 10,
  },
  botaoRemoverTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: cores.vermelho,
  },

  /* ---------- Status ---------- */
  statusLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.fundoSuave,
  },
  statusTextos: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusPonto: {
    width: 8,
    height: 8,
    marginRight: 10,
    borderRadius: 4,
  },
  statusTitulo: {
    fontSize: 15,
    fontWeight: '600',
    color: cores.textoForte,
  },

  /* ---------- Botões ---------- */
  botoes: {
    marginTop: 24,
  },
  botaoPrincipal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 54,
    borderRadius: 16,
    backgroundColor: cores.marca,
    ...sombraMarca,
  },
  botaoPrincipalTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FBE3B8',
  },
  botaoCancelar: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    marginTop: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.branco,
  },
  botaoCancelarTexto: {
    fontSize: 15,
    fontWeight: '600',
    color: cores.texto,
  },
});