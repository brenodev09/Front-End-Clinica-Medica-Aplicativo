import { StyleSheet, Platform, StatusBar } from 'react-native';

export const cores = {
  marca: '#2B5443',
  marcaClara: '#E3EEE6',
  marcaFundo: '#EEF4F0',
  fundo: '#EFF0EE',
  branco: '#FFFFFF',
  textoForte: '#1D3329',
  texto: '#2F4439',
  textoSuave: '#6B7D73',
  borda: '#DCE2DD',
  bordaSuave: '#E8ECE8',
  verde: '#2F6B50',
  verdeFundo: '#E3EEE6',
  ambar: '#B8802F',
  ambarFundo: '#F7ECD9',
  vermelho: '#B54A4A',
};

const sombraSuave = Platform.select({
  ios: {
    shadowColor: '#2B5443',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
  },
  android: { elevation: 2 },
});

const sombraMarca = Platform.select({
  ios: {
    shadowColor: cores.marca,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
  },
  android: { elevation: 6 },
});

export const styles = StyleSheet.create({
  /* ---------- Base ---------- */
  safe: {
    flex: 1,
    backgroundColor: cores.marca,
  },
  scrollView: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },

  /* ---------- Cabeçalho ---------- */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: -20,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 22,
    backgroundColor: cores.marca,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerEsquerda: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#D4A56A',
    backgroundColor: '#FBE3B8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  avatarTexto: {
    fontSize: 17,
    fontWeight: '700',
    color: cores.marca,
  },
  headerTextos: {
    flex: 1,
  },
  saudacao: {
    fontSize: 13,
    color: '#A8D5BE',
  },
  nomeAdmin: {
    marginTop: 2,
    fontSize: 19,
    fontWeight: '700',
    color: '#FBE3B8',
  },
  botaoNotificacao: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3E8465',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pontoNotificacao: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D95C5C',
  },

  /* ---------- Seções ---------- */
  secao: {
    marginTop: 26,
  },
  secaoCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  secaoTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: cores.textoForte,
  },
  secaoDetalhe: {
    fontSize: 13,
    color: cores.textoSuave,
  },
  secaoLink: {
    fontSize: 13,
    fontWeight: '600',
    color: cores.marca,
  },

  /* ---------- Resumo do dia: destaque ---------- */
  destaque: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: cores.marca,
    borderRadius: 22,
    padding: 20,
    overflow: 'hidden',
    ...sombraMarca,
  },
  destaqueCirculoGrande: {
    position: 'absolute',
    right: -44,
    top: -56,
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 1.2,
    borderColor: '#D4A56A',
  },
  destaqueCirculoPequeno: {
    position: 'absolute',
    right: 56,
    bottom: -46,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(62,132,101,0.45)',
  },
  destaqueRotulo: {
    fontSize: 14,
    fontWeight: '500',
    color: '#E3EEE6',
  },
  destaqueValor: {
    marginTop: 4,
    fontSize: 46,
    lineHeight: 52,
    fontWeight: '800',
    color: '#FBE3B8',
  },
  destaqueLegenda: {
    fontSize: 13,
    color: '#BFDCCB',
  },
  destaqueIcone: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ---------- Resumo do dia: indicadores ---------- */
  indicadores: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  resumoErro: {
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 12,
  },
  indicador: {
    flex: 1,
    backgroundColor: cores.branco,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: 14,
  },
  indicadorIcone: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  indicadorValor: {
    fontSize: 22,
    fontWeight: '700',
    color: cores.textoForte,
  },
  indicadorRotulo: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    color: cores.textoSuave,
  },

  /* ---------- Atalhos ---------- */
  atalhos: {
    flexDirection: 'row',
    gap: 12,
  },
  atalho: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    backgroundColor: cores.branco,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  atalhoIcone: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: cores.marcaFundo,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  atalhoTexto: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '600',
    color: cores.texto,
  },

  /* ---------- Próximas consultas ---------- */
  lista: {
    backgroundColor: cores.branco,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingHorizontal: 16,
    ...sombraSuave,
  },
  listaEstado: {
    paddingVertical: 14,
    gap: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  itemBorda: {
    borderBottomWidth: 1,
    borderBottomColor: cores.bordaSuave,
  },
  itemHorario: {
    width: 48,
    fontSize: 15,
    fontWeight: '700',
    color: cores.textoForte,
  },
  itemLinha: {
    width: 3,
    alignSelf: 'stretch',
    borderRadius: 2,
    marginHorizontal: 12,
  },
  itemTextos: {
    flex: 1,
  },
  itemPaciente: {
    fontSize: 15,
    fontWeight: '600',
    color: cores.textoForte,
  },
  itemMedico: {
    marginTop: 2,
    fontSize: 13,
    color: cores.textoSuave,
  },
  status: {
    marginLeft: 8,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  statusTexto: {
    fontSize: 11,
    fontWeight: '700',
  },
});