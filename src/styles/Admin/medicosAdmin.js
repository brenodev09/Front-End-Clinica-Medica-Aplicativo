import { StyleSheet, Platform, StatusBar } from 'react-native';

export const cores = {
  azul: '#2563EB',
  azulClaro: '#DBEAFE',
  azulFundo: '#EFF6FF',
  fundo: '#F1F5F9',
  branco: '#FFFFFF',
  textoForte: '#0F172A',
  texto: '#334155',
  textoSuave: '#64748B',
  borda: '#E2E8F0',
  bordaSuave: '#EEF2F6',
  cinza: '#94A3B8',
  cinzaFundo: '#E2E8F0',
  verde: '#16A34A',
  verdeFundo: '#DCFCE7',
  vermelho: '#DC2626',
  vermelhoFundo: '#FEF2F2',
};

const sombraSuave = Platform.select({
  ios: {
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  android: { elevation: 2 },
});

const sombraAzul = Platform.select({
  ios: {
    shadowColor: cores.azul,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  android: { elevation: 4 },
});

export const styles = StyleSheet.create({
  /* ---------- Base ---------- */
  safe: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  lista: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  separador: {
    height: 10,
  },

  /* ---------- Cabeçalho ---------- */
  cabecalho: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 16 : 16,
  },
  tituloLinha: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  titulo: {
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
  botaoCadastrar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: cores.azul,
    borderRadius: 14,
    paddingVertical: 11,
    paddingHorizontal: 14,
    ...sombraAzul,
  },
  botaoCadastrarTexto: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.branco,
  },

  /* ---------- Indicadores ---------- */
  indicadores: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  indicador: {
    flex: 1,
    backgroundColor: cores.branco,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  indicadorTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  indicadorPonto: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  indicadorRotulo: {
    fontSize: 12,
    fontWeight: '500',
    color: cores.textoSuave,
  },
  indicadorValor: {
    fontSize: 24,
    fontWeight: '700',
    color: cores.textoForte,
  },

  /* ---------- Busca e filtros ---------- */
  busca: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    marginTop: 20,
    paddingHorizontal: 14,
    backgroundColor: cores.branco,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  buscaInput: {
    flex: 1,
    marginLeft: 10,
    paddingVertical: 0,
    fontSize: 15,
    color: cores.textoForte,
  },
  filtroRotulo: {
    marginTop: 16,
    marginBottom: 8,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: cores.textoSuave,
  },
  chips: {
    marginHorizontal: -20,
  },
  chipsConteudo: {
    paddingHorizontal: 20,
    gap: 8,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: cores.branco,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  chipAtivo: {
    backgroundColor: cores.azul,
    borderColor: cores.azul,
  },
  chipTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: cores.texto,
  },
  chipTextoAtivo: {
    color: cores.branco,
  },
  segmentos: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 12,
    backgroundColor: cores.cinzaFundo,
  },
  segmento: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 10,
  },
  segmentoAtivo: {
    backgroundColor: cores.branco,
    ...sombraSuave,
  },
  segmentoTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: cores.textoSuave,
  },
  segmentoTextoAtivo: {
    color: cores.azul,
  },
  contagem: {
    marginTop: 20,
    marginBottom: 12,
    fontSize: 13,
    fontWeight: '500',
    color: cores.textoSuave,
  },

  /* ---------- Cartão do médico ---------- */
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: cores.branco,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  avatarImagem: {
    backgroundColor: cores.azulClaro,
  },
  avatarIniciais: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.azulClaro,
  },
  avatarTexto: {
    fontWeight: '700',
    color: cores.azul,
  },
  cartaoTextos: {
    flex: 1,
    marginLeft: 12,
  },
  cartaoNome: {
    fontSize: 15,
    fontWeight: '700',
    color: cores.textoForte,
  },
  cartaoEspecialidade: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '600',
    color: cores.azul,
  },
  cartaoRodape: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  cartaoCrm: {
    fontSize: 12,
    color: cores.textoSuave,
  },
  botaoMais: {
    width: 36,
    height: 36,
    marginLeft: 4,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ---------- Status ---------- */
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  statusAtivo: {
    backgroundColor: cores.verdeFundo,
  },
  statusInativo: {
    backgroundColor: cores.cinzaFundo,
  },
  statusPonto: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  statusTexto: {
    fontSize: 11,
    fontWeight: '700',
  },

  /* ---------- Estado vazio ---------- */
  vazio: {
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 36,
    paddingHorizontal: 24,
    backgroundColor: cores.branco,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  vazioIcone: {
    width: 64,
    height: 64,
    marginBottom: 16,
    borderRadius: 20,
    backgroundColor: cores.azulFundo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vazioTitulo: {
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    color: cores.textoForte,
  },
  vazioTexto: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: cores.textoSuave,
  },
  vazioBotao: {
    marginTop: 20,
  },
  botaoContorno: {
    marginTop: 20,
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.azulClaro,
    backgroundColor: cores.azulFundo,
  },
  botaoContornoTexto: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.azul,
  },

  /* ---------- Folha de ações (menu e confirmação) ---------- */
  fundoModal: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(15,23,42,0.45)',
  },
  fundoToque: {
    ...StyleSheet.absoluteFillObject,
  },
  folha: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
    backgroundColor: cores.branco,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  folhaAlca: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    marginBottom: 16,
    borderRadius: 2,
    backgroundColor: cores.borda,
  },
  folhaCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  folhaTextos: {
    flex: 1,
    marginLeft: 12,
  },
  folhaNome: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.textoForte,
  },
  folhaCrm: {
    marginTop: 2,
    fontSize: 13,
    color: cores.textoSuave,
  },
  folhaDivisor: {
    height: 1,
    marginBottom: 6,
    backgroundColor: cores.bordaSuave,
  },
  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  opcaoIcone: {
    width: 40,
    height: 40,
    marginRight: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  opcaoTexto: {
    fontSize: 15,
    fontWeight: '600',
  },

  /* ---------- Confirmação de desativação ---------- */
  confirmaIcone: {
    alignSelf: 'center',
    width: 56,
    height: 56,
    marginBottom: 12,
    borderRadius: 18,
    backgroundColor: cores.vermelhoFundo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmaTitulo: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    color: cores.textoForte,
  },
  confirmaTexto: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: cores.textoSuave,
  },
  confirmaBotoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  botaoSecundario: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.borda,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoSecundarioTexto: {
    fontSize: 15,
    fontWeight: '600',
    color: cores.texto,
  },
  botaoPerigo: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: cores.vermelho,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoPerigoTexto: {
    fontSize: 15,
    fontWeight: '700',
    color: cores.branco,
  },
});