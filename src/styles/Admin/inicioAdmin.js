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
  verde: '#16A34A',
  verdeFundo: '#DCFCE7',
  ambar: '#D97706',
  ambarFundo: '#FEF3C7',
  vermelho: '#EF4444',
};

const sombraSuave = Platform.select({
  ios: {
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
  },
  android: { elevation: 2 },
});

const sombraAzul = Platform.select({
  ios: {
    shadowColor: cores.azul,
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
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 12,
    paddingBottom: 4,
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
    borderRadius: 16,
    backgroundColor: cores.azul,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarTexto: {
    fontSize: 17,
    fontWeight: '700',
    color: cores.branco,
  },
  headerTextos: {
    flex: 1,
  },
  saudacao: {
    fontSize: 13,
    color: cores.textoSuave,
  },
  nomeAdmin: {
    marginTop: 2,
    fontSize: 19,
    fontWeight: '700',
    color: cores.textoForte,
  },
  botaoNotificacao: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: cores.branco,
    borderWidth: 1,
    borderColor: cores.borda,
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
    backgroundColor: cores.vermelho,
    borderWidth: 2,
    borderColor: cores.branco,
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
    color: cores.azul,
  },

  /* ---------- Resumo do dia: destaque ---------- */
  destaque: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: cores.azul,
    borderRadius: 22,
    padding: 20,
    overflow: 'hidden',
    ...sombraAzul,
  },
  destaqueCirculoGrande: {
    position: 'absolute',
    right: -44,
    top: -56,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  destaqueCirculoPequeno: {
    position: 'absolute',
    right: 56,
    bottom: -46,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  destaqueRotulo: {
    fontSize: 14,
    fontWeight: '500',
    color: '#DBEAFE',
  },
  destaqueValor: {
    marginTop: 4,
    fontSize: 46,
    lineHeight: 52,
    fontWeight: '800',
    color: cores.branco,
  },
  destaqueLegenda: {
    fontSize: 13,
    color: '#BFDBFE',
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
    backgroundColor: cores.azulFundo,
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