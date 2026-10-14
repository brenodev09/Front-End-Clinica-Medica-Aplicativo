import { StyleSheet, Platform, StatusBar } from 'react-native';

export const cores = {
  azul: '#2563EB',
  azulClaro: '#DBEAFE',
  azulFundo: '#EFF6FF',
  fundo: '#F1F5F9',
  fundoSuave: '#F8FAFC',
  branco: '#FFFFFF',
  textoForte: '#0F172A',
  texto: '#334155',
  textoSuave: '#64748B',
  placeholder: '#94A3B8',
  borda: '#E2E8F0',
  cinza: '#94A3B8',
  cinzaFundo: '#E2E8F0',
  verde: '#16A34A',
  vermelho: '#DC2626',
  vermelhoFundo: '#FEF2F2',
};

const sombraSuave = Platform.select({
  ios: {
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
  },
  android: { elevation: 2 },
});

const sombraAzul = Platform.select({
  ios: {
    shadowColor: cores.azul,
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
    borderColor: cores.azul,
    backgroundColor: cores.azulFundo,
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
    backgroundColor: cores.azulFundo,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: cores.azulClaro,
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
    borderColor: cores.azulClaro,
    backgroundColor: cores.azulFundo,
  },
  botaoImagemTexto: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.azul,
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
    backgroundColor: cores.azul,
    ...sombraAzul,
  },
  botaoPrincipalTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.branco,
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