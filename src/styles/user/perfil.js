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
  cinzaBorda: '#DCE2DD',
  cinzaFundo: '#EFF0EE',
  verde: '#2F6B50',
  verdeFundo: '#E3EEE6',
  vermelho: '#B54A4A',
  vermelhoFundo: '#FCE8E8',
  vermelhoBorda: '#F0C4C4',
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
    backgroundColor: cores.marca,
  },
  scrollView: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  scroll: {
    paddingBottom: 40,
  },

  /* ---------- Cabeçalho ---------- */
  header: {
    paddingTop: 16,
    paddingBottom: 72,
    paddingHorizontal: 24,
    backgroundColor: cores.marca,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    alignItems: 'center',
  },
  headerTopo: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitulo: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FBE3B8',
    letterSpacing: 0.2,
  },
  botaoIconeHeader: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarAnel: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: '#D4A56A',
    backgroundColor: '#FBE3B8',
  },
  avatarCamera: {
    position: 'absolute',
    right: 2,
    bottom: 4,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: cores.branco,
    alignItems: 'center',
    justifyContent: 'center',
    ...sombraSuave,
  },
  nome: {
    marginTop: 14,
    fontSize: 22,
    fontWeight: '700',
    color: '#FBE3B8',
  },
  infoComplementar: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  infoComplementarTexto: {
    marginLeft: 6,
    fontSize: 13,
    fontWeight: '500',
    color: '#FBE3B8',
  },

  /* ---------- Estatísticas ---------- */
  statsContainer: {
    marginHorizontal: 20,
    marginTop: -44,
    flexDirection: 'row',
    backgroundColor: cores.branco,
    borderRadius: 22,
    paddingVertical: 18,
    ...sombraSuave,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivisor: {
    width: 1,
    backgroundColor: cores.cinzaBorda,
    marginVertical: 6,
  },
  statIcone: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: cores.marcaFundo,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statNumero: {
    fontSize: 22,
    fontWeight: '700',
    color: cores.textoForte,
  },
  statRotulo: {
    marginTop: 2,
    fontSize: 12,
    color: cores.textoSuave,
  },

  /* ---------- Cards ---------- */
  card: {
    marginHorizontal: 20,
    marginTop: 18,
    backgroundColor: cores.branco,
    borderRadius: 22,
    padding: 20,
    ...sombraSuave,
  },
  cardCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: cores.textoForte,
  },
  cardLink: {
    fontSize: 13,
    fontWeight: '600',
    color: cores.marca,
    textDecorationLine: 'underline',
  },

  /* ---------- Informações pessoais ---------- */
  linhaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  linhaInfoBorda: {
    borderBottomWidth: 1,
    borderBottomColor: cores.cinzaBorda,
  },
  linhaIcone: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: cores.marcaFundo,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  linhaRotulo: {
    fontSize: 12,
    color: cores.textoSuave,
  },
  linhaValor: {
    marginTop: 2,
    fontSize: 15,
    fontWeight: '600',
    color: cores.textoForte,
  },

  /* ---------- Dados de saúde ---------- */
  saudeGrade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  saudeTile: {
    width: '48%',
    backgroundColor: cores.cinzaFundo,
    borderWidth: 1,
    borderColor: cores.cinzaBorda,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  saudeTileTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  saudeTileRotulo: {
    marginLeft: 6,
    fontSize: 12,
    color: cores.textoSuave,
  },
  saudeTileValor: {
    fontSize: 20,
    fontWeight: '700',
    color: cores.textoForte,
  },
  saudeTileUnidade: {
    fontSize: 13,
    fontWeight: '500',
    color: cores.textoSuave,
  },
  alergiasLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 2,
  },
  alergiasRotulo: {
    fontSize: 13,
    color: cores.textoSuave,
    marginRight: 8,
  },
  chip: {
    backgroundColor: cores.marcaFundo,
    borderRadius: 12,
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginRight: 6,
  },
  chipTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: cores.marca,
  },

  /* ---------- Próxima consulta ---------- */
  consultaCard: {
    marginHorizontal: 20,
    marginTop: 18,
    backgroundColor: cores.marcaFundo,
    borderWidth: 1,
    borderColor: cores.marcaBorda,
    borderRadius: 22,
    padding: 20,
    ...sombraSuave,
  },
  consultaTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  consultaTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: cores.textoForte,
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.verdeFundo,
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  statusPonto: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: cores.verde,
    marginRight: 6,
  },
  statusTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: cores.verde,
  },
  consultaCorpo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dataBloco: {
    width: 62,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: cores.marca,
    alignItems: 'center',
    marginRight: 16,
  },
  dataDia: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FBE3B8',
    lineHeight: 28,
  },
  dataMes: {
    fontSize: 12,
    fontWeight: '600',
    color: '#BFDCCB',
  },
  consultaDetalhes: {
    flex: 1,
  },
  medicoNome: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.textoForte,
  },
  medicoEspecialidade: {
    marginTop: 2,
    fontSize: 13,
    color: cores.textoSuave,
  },
  consultaMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  consultaMetaTexto: {
    marginLeft: 6,
    marginRight: 14,
    fontSize: 13,
    fontWeight: '500',
    color: cores.texto,
  },

  /* ---------- Menu ---------- */
  menuCard: {
    marginHorizontal: 20,
    marginTop: 18,
    backgroundColor: cores.branco,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 6,
    ...sombraSuave,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  menuItemBorda: {
    borderBottomWidth: 1,
    borderBottomColor: cores.cinzaBorda,
  },
  menuIcone: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: cores.marcaFundo,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuTexto: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: cores.textoForte,
  },
  menuBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: cores.marca,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginRight: 8,
  },
  menuBadgeTexto: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FBE3B8',
  },

  /* ---------- Sair ---------- */
  botaoSair: {
    marginHorizontal: 20,
    marginTop: 24,
    height: 54,
    borderRadius: 30,
    backgroundColor: cores.vermelhoFundo,
    borderWidth: 1,
    borderColor: cores.vermelhoBorda,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoSairTexto: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '700',
    color: cores.vermelho,
  },
  versao: {
    marginTop: 18,
    textAlign: 'center',
    fontSize: 12,
    color: cores.textoSuave,
  },
});
