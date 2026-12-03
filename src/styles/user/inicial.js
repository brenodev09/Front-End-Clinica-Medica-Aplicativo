import { StyleSheet } from 'react-native';

import { cores } from '../../theme';

/* Início do paciente — verde Acolhe */

const styles = StyleSheet.create({
  /* ---------- Estrutura ---------- */
  screen: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  bleed: {
    marginHorizontal: -20,
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.creme,
  },
  inicialTexto: {
    fontSize: 20,
    fontWeight: '700',
    color: cores.verde,
  },

  /* ---------- Cabeçalho (faixa verde) ---------- */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 22,
    backgroundColor: cores.verde,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: cores.dourado,
    backgroundColor: cores.creme,
  },
  headerTexts: {
    flex: 1,
    marginLeft: 12,
  },
  greeting: {
    fontSize: 19,
    fontWeight: '700',
    color: cores.creme,
    letterSpacing: -0.2,
  },
  greetingSub: {
    marginTop: 2,
    fontSize: 13,
    color: '#FBE3B8',
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.verdeMedio,
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#D95C5C',
  },

  /* ---------- Card principal ---------- */
  hero: {
    minHeight: 190,
    padding: 22,
    borderRadius: 24,
    overflow: 'hidden',
    justifyContent: 'center',
    backgroundColor: cores.verde,
  },
  heroCircle: {
    position: 'absolute',
    top: -70,
    right: -60,
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 1.2,
    borderColor: cores.dourado,
  },
  heroContent: {
    width: '78%',
  },
  heroTag: {
    alignSelf: 'flex-start',
  },
  heroTagText: {
    fontSize: 12,
    fontWeight: '500',
    color: cores.creme,
  },
  heroTitle: {
    marginTop: 10,
    fontSize: 26,
    lineHeight: 31,
    fontWeight: '700',
    color: cores.creme,
    letterSpacing: -0.4,
  },
  heroText: {
    marginTop: 8,
    fontSize: 13.5,
    lineHeight: 19,
    color: '#FBE3B8',
  },
  heroButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    paddingVertical: 6,
    paddingLeft: 18,
    paddingRight: 6,
    borderRadius: 28,
    backgroundColor: cores.creme,
  },
  heroButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.verde,
  },
  heroButtonIcon: {
    width: 34,
    height: 34,
    marginLeft: 12,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.verde,
  },

  /* ---------- Títulos de seção ---------- */
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 28,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: cores.verde,
    letterSpacing: -0.3,
  },
  sectionLink: {
    fontSize: 13,
    fontWeight: '700',
    color: cores.verde,
    textDecorationLine: 'underline',
  },

  /* ---------- Especialidades ---------- */
  specialtiesRow: {
    paddingHorizontal: 20,
  },
  specialtiesState: {
    marginVertical: 20,
  },
  specialtiesStateText: {
    fontSize: 13,
    color: cores.textoSuave,
  },
  specialtyItem: {
    width: 82,
    marginRight: 10,
    alignItems: 'center',
  },
  specialtyCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.branco,
    borderWidth: 1.5,
    borderColor: cores.borda,
    overflow: 'hidden',
  },
  specialtyCircleActive: {
    backgroundColor: cores.verde,
    borderColor: cores.verde,
  },
  specialtyImage: {
    width: '100%',
    height: '100%',
  },
  specialtyImageFallback: {
    backgroundColor: cores.verdeSuave,
  },
  specialtyLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '600',
    color: cores.verde,
    textAlign: 'center',
  },
  specialtyLabelActive: {
    fontWeight: '700',
    color: cores.verde,
  },

  /* ---------- Próxima consulta ---------- */
  appointmentCard: {
    padding: 16,
    backgroundColor: cores.branco,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  appointmentTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorPhoto: {
    width: 54,
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.dourado,
    backgroundColor: cores.creme,
  },
  doctorInfo: {
    flex: 1,
    marginLeft: 12,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.verde,
  },
  doctorSpecialty: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '500',
    color: cores.textoSuave,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: cores.verdeSuave,
  },
  statusDot: {
    width: 6,
    height: 6,
    marginRight: 6,
    borderRadius: 3,
    backgroundColor: cores.verdeMedio,
  },
  statusText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: cores.verde,
  },
  divider: {
    height: 1,
    marginVertical: 14,
    backgroundColor: cores.borda,
  },
  appointmentBottom: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaIcon: {
    width: 36,
    height: 36,
    marginRight: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.fundo,
  },
  metaLabel: {
    fontSize: 11.5,
    color: cores.textoSuave,
  },
  metaValue: {
    marginTop: 1,
    fontSize: 14,
    fontWeight: '700',
    color: cores.verde,
  },
  chevronCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.verde,
  },

  /* ---------- Campanhas e dicas ---------- */
  tipsRow: {
    paddingHorizontal: 20,
  },
  tipCard: {
    width: 262,
    height: 168,
    marginRight: 14,
    padding: 18,
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  tipIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(251, 227, 184, 0.16)',
  },
  tipTexts: {
    width: '92%',
  },
  tipTag: {
    marginBottom: 4,
    fontSize: 11,
    fontWeight: '700',
    color: cores.dourado,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  tipTitle: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '700',
    color: cores.creme,
  },
  tipLinkRow: {
    position: 'absolute',
    top: 26,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipLink: {
    marginRight: 4,
    fontSize: 12,
    fontWeight: '600',
    color: cores.creme,
  },
});

export default styles;
