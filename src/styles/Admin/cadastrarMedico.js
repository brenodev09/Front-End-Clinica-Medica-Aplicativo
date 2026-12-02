
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 35,
  },

  // Cabeçalho
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  botaoVoltar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  iconeVoltar: {
    fontSize: 34,
    lineHeight: 38,
    color: '#1E40AF',
    marginTop: -4,
  },

  textosCabecalho: {
    flex: 1,
  },

  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },

  subtitulo: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
  },

  // Banner
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF2FF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#D7E5FF',
  },

  iconeBanner: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  emojiMedico: {
    color: '#FFFFFF',
    fontSize: 30,
  },

  textosBanner: {
    flex: 1,
  },

  tituloBanner: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 5,
  },

  subtituloBanner: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
  },

  // Seções
  secao: {
    marginBottom: 26,
  },

  tituloSecaoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  linhaAzul: {
    width: 4,
    height: 22,
    backgroundColor: '#2563EB',
    borderRadius: 4,
    marginRight: 10,
  },

  tituloSecao: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },

  // Campos
  campoContainer: {
    marginBottom: 17,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },

  input: {
    height: 51,
    borderWidth: 1,
    borderColor: '#DCE3EC',
    borderRadius: 12,
    paddingHorizontal: 15,
    backgroundColor: '#FFFFFF',
    color: '#0F172A',
    fontSize: 14,
  },

  linhaCampos: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },

  campoCrm: {
    flex: 1,
  },

  campoUf: {
    width: 95,
  },

  // Seletores
  seletor: {
    height: 51,
    borderWidth: 1,
    borderColor: '#DCE3EC',
    borderRadius: 12,
    paddingHorizontal: 15,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  textoSeletor: {
    fontSize: 14,
    color: '#0F172A',
    flex: 1,
  },

  placeholderSeletor: {
    color: '#94A3B8',
  },

  seta: {
    fontSize: 22,
    color: '#64748B',
    marginLeft: 8,
  },

  // Senha
  campoSenha: {
    height: 51,
    borderWidth: 1,
    borderColor: '#DCE3EC',
    borderRadius: 12,
    paddingLeft: 15,
    paddingRight: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
  },

  inputSenha: {
    flex: 1,
    height: '100%',
    color: '#0F172A',
    fontSize: 14,
  },

  botaoMostrarSenha: {
    paddingVertical: 10,
    paddingLeft: 10,
  },

  textoMostrarSenha: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563EB',
  },

  ajudaSenha: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 8,
    lineHeight: 16,
  },

  erroEnvio: {
    color: '#B91C1C',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
  },

  // Botões
  acoes: {
    marginTop: 2,
    gap: 12,
  },

  botaoCadastrar: {
    height: 54,
    backgroundColor: '#2563EB',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },

  textoBotaoCadastrar: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  botaoCancelar: {
    height: 51,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE3EC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoBotaoCancelar: {
    color: '#475569',
    fontSize: 14,
    fontWeight: '600',
  },

  // Modal
  fundoModal: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  conteudoModal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    maxHeight: '75%',
  },

  cabecalhoModal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  tituloModal: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },

  fecharModal: {
    color: '#64748B',
    fontSize: 20,
    paddingLeft: 12,
  },

  listaOpcoes: {
    flexGrow: 0,
  },

  opcaoModal: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  textoOpcao: {
    color: '#334155',
    fontSize: 14,
  },

  setaOpcao: {
    fontSize: 23,
    color: '#2563EB',
  },
});

export default styles;
