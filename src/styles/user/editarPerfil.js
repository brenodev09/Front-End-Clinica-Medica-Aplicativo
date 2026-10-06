import { StyleSheet, Platform } from 'react-native';

export const cores = {
  azul: '#2563EB',
  azulClaro: '#60A5FA',
  azulFundo: '#EFF6FF',
  azulBorda: '#DBEAFE',
  branco: '#FFFFFF',
  fundo: '#F3F6FB',
  textoForte: '#0F172A',
  texto: '#334155',
  textoSuave: '#64748B',
  placeholder: '#94A3B8',
  cinzaBorda: '#E2E8F0',
  cinzaFundo: '#F1F5F9',
  cinzaDesabilitado: '#94A3B8',
  vermelho: '#DC2626',
  vermelhoFundo: '#FEF2F2',
  vermelhoBorda: '#FECACA',
  verde: '#16A34A',
  verdeFundo: '#DCFCE7',
};

const sombraSuave = Platform.select({
  ios: {
    shadowColor: '#1E3A8A',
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
    backgroundColor: cores.azulFundo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoVoltarTexto: {
    fontSize: 28,
    lineHeight: 30,
    color: cores.azul,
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
    color: cores.azul,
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
    borderColor: cores.azul,
    backgroundColor: cores.azulFundo,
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
    borderColor: cores.azul,
    backgroundColor: cores.azulFundo,
  },
  opcaoTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.textoSuave,
  },
  opcaoTextoAtivo: {
    color: cores.azul,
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
    backgroundColor: cores.azul,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: cores.azul,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 14,
      },
      android: { elevation: 6 },
    }),
  },
  botaoSalvarDesabilitado: {
    backgroundColor: cores.azulClaro,
  },
  botaoSalvarTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.branco,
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