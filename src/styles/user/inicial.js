import { StyleSheet } from 'react-native';

/* Paleta: azul #1E6BFF · azul profundo #0B3FA8 · azul claro #EAF2FF
   branco · fundo #F3F6FB · cinzas suaves */

const styles = StyleSheet.create({
  /* ---------- Estrutura ---------- */
  screen: {
    flex: 1,
    backgroundColor: '#F3F6FB',
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  bleed: {
    marginHorizontal: -20,
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF2FF',
  },

  /* ---------- Cabeçalho ---------- */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#EAF2FF',
  },
  headerTexts: {
    flex: 1,
    marginLeft: 12,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F1B33',
    letterSpacing: -0.3,
  },
  greetingSub: {
    marginTop: 2,
    fontSize: 13,
    color: '#6B7A90',
  },
  bellButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#0B3FA8',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  bellDot: {
    position: 'absolute',
    top: 11,
    right: 12,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF4D5E',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  /* ---------- Card principal ---------- */
  hero: {
    marginTop: 22,
    minHeight: 204,
    flexDirection: 'row',
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#0B3FA8',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.25,
    shadowRadius: 22,
    elevation: 10,
  },
  heroCircle: {
    position: 'absolute',
    top: -60,
    left: -40,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  heroContent: {
    width: '60%',
    paddingTop: 20,
    paddingBottom: 20,
    paddingLeft: 20,
    justifyContent: 'center',
    zIndex: 2,
  },
  heroTag: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  heroTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  heroTitle: {
    marginTop: 10,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.4,
  },
  heroText: {
    marginTop: 6,
    fontSize: 12.5,
    lineHeight: 18,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  heroButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 6,
    paddingLeft: 14,
    paddingRight: 6,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
  },
  heroButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0B3FA8',
  },
  heroButtonIcon: {
    width: 28,
    height: 28,
    marginLeft: 10,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E6BFF',
  },
  heroImageArea: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '46%',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroImageFallback: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  heroImageFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '60%',
  },

  /* ---------- Títulos de seção ---------- */
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F1B33',
    letterSpacing: -0.3,
  },
  sectionLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E6BFF',
  },

  /* ---------- Especialidades ---------- */
  specialtiesRow: {
    paddingHorizontal: 20,
  },
  specialtyItem: {
    width: 78,
    marginRight: 12,
    alignItems: 'center',
  },
  specialtyCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E3EBF7',
    shadowColor: '#0B3FA8',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  specialtyCircleActive: {
    backgroundColor: '#1E6BFF',
    borderColor: '#1E6BFF',
    shadowColor: '#1E6BFF',
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 6,
  },
  specialtyLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7A90',
    textAlign: 'center',
  },
  specialtyLabelActive: {
    fontWeight: '700',
    color: '#0F1B33',
  },

  /* ---------- Próxima consulta ---------- */
  appointmentCard: {
    padding: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    shadowColor: '#0B3FA8',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
  },
  appointmentTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorPhoto: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#EAF2FF',
  },
  doctorInfo: {
    flex: 1,
    marginLeft: 12,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F1B33',
  },
  doctorSpecialty: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '500',
    color: '#1E6BFF',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: '#E6F8EE',
  },
  statusDot: {
    width: 6,
    height: 6,
    marginRight: 6,
    borderRadius: 3,
    backgroundColor: '#1FB36B',
  },
  statusText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#13915A',
  },
  divider: {
    height: 1,
    marginVertical: 16,
    backgroundColor: '#EDF1F7',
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
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF2FF',
  },
  metaLabel: {
    fontSize: 11.5,
    color: '#8A97AB',
  },
  metaValue: {
    marginTop: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#0F1B33',
  },
  chevronCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF2FF',
  },

  /* ---------- Campanhas e dicas ---------- */
  tipsRow: {
    paddingHorizontal: 20,
  },
  tipCard: {
    width: 276,
    height: 168,
    marginRight: 14,
    padding: 18,
    borderRadius: 24,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  tipCircle: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  tipIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  tipTexts: {
    width: '88%',
  },
  tipTag: {
    marginBottom: 4,
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.8)',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  tipTitle: {
    fontSize: 15.5,
    lineHeight: 21,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  tipLinkRow: {
    position: 'absolute',
    top: 28,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipLink: {
    marginRight: 4,
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  /* ---------- Barra de navegação inferior ---------- */
  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    paddingTop: 10,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    shadowColor: '#0B3FA8',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 16,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  tabIconWrap: {
    width: 52,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconWrapActive: {
    backgroundColor: '#EAF2FF',
  },
  tabLabel: {
    marginTop: 4,
    fontSize: 11.5,
    fontWeight: '500',
    color: '#8A97AB',
  },
  tabLabelActive: {
    fontWeight: '700',
    color: '#1E6BFF',
  },
});

export default styles;