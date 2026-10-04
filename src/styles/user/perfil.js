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
  cinzaBorda: '#E8EDF4',
  cinzaFundo: '#F8FAFC',
  verde: '#16A34A',
  verdeFundo: '#DCFCE7',
  vermelho: '#DC2626',
  vermelhoFundo: '#FEF2F2',
  vermelhoBorda: '#FECACA',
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
  scroll: {
    paddingBottom: 40,
  },

  /* ---------- Cabeçalho ---------- */
  header: {
    paddingTop: Platform.OS === 'android' ? 52 : 24,
    paddingBottom: 72,
    paddingHorizontal: 24,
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
    color: cores.branco,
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
    borderColor: cores.branco,
    backgroundColor: cores.azulBorda,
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
    color: cores.branco,
  },
  infoComplementar: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  infoComplementarTexto: {
    marginLeft: 6,
    fontSize: 13,
    fontWeight: '500',
    color: cores.branco,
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
    backgroundColor: cores.azulFundo,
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
    color: cores.azul,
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
    backgroundColor: cores.azulFundo,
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
    backgroundColor: cores.azulFundo,
    borderRadius: 12,
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginRight: 6,
  },
  chipTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: cores.azul,
  },

  /* ---------- Próxima consulta ---------- */
  consultaCard: {
    marginHorizontal: 20,
    marginTop: 18,
    backgroundColor: cores.azulFundo,
    borderWidth: 1,
    borderColor: cores.azulBorda,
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
    backgroundColor: cores.azul,
    alignItems: 'center',
    marginRight: 16,
  },
  dataDia: {
    fontSize: 24,
    fontWeight: '700',
    color: cores.branco,
    lineHeight: 28,
  },
  dataMes: {
    fontSize: 12,
    fontWeight: '600',
    color: '#BFDBFE',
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
  consultaAcoes: {
    flexDirection: 'row',
    marginTop: 18,
  },
  botaoPrimario: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    backgroundColor: cores.azul,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  botaoPrimarioTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.branco,
  },
  botaoSecundario: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    backgroundColor: cores.branco,
    borderWidth: 1,
    borderColor: cores.azulBorda,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoSecundarioTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.azul,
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
    backgroundColor: cores.azulFundo,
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
    backgroundColor: cores.azul,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginRight: 8,
  },
  menuBadgeTexto: {
    fontSize: 12,
    fontWeight: '700',
    color: cores.branco,
  },

  /* ---------- Sair ---------- */
  botaoSair: {
    marginHorizontal: 20,
    marginTop: 24,
    height: 54,
    borderRadius: 18,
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