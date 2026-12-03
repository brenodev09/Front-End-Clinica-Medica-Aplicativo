import { StyleSheet } from 'react-native';

/* Paleta: fundo #EFF0EE · marca principal #2B5443 · superfícies brancas
   textos em cinza (#1D3329, #4F6158, #6B7D73, #93A399) · vermelho #B54A4A */

const styles = StyleSheet.create({
    /* ---------- Estrutura ---------- */
    screen: {
        flex: 1,
        backgroundColor: '#EFF0EE',
    },
    content: {
        width: '100%',
        maxWidth: 560,
        alignSelf: 'center',
        paddingHorizontal: 20,
    },

    /* ---------- Cabeçalho (faixa verde) ---------- */
    hero: {
        paddingHorizontal: 20,
        paddingBottom: 32,
        backgroundColor: '#2B5443',
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
    },
    title: {
        fontSize: 17,
        fontWeight: '600',
        color: '#FFFFFF',
        textAlign: 'center',
        letterSpacing: 0.2,
    },

    /* ---------- Identificação ---------- */
    identity: {
        alignItems: 'center',
        marginTop: 24,
    },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FBE3B8',
        borderWidth: 3,
        borderColor: '#D4A56A',
    },
    avatarImage: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: '#FBE3B8',
        borderWidth: 3,
        borderColor: '#D4A56A',
    },
    avatarText: {
        fontSize: 30,
        fontWeight: '700',
        color: '#2B5443',
        letterSpacing: 0.5,
    },
    name: {
        marginTop: 14,
        maxWidth: '100%',
        fontSize: 20,
        fontWeight: '700',
        color: '#FBE3B8',
        letterSpacing: -0.2,
    },
    email: {
        marginTop: 3,
        maxWidth: '100%',
        fontSize: 14,
        color: '#A8D5BE',
    },
    roleBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: 999,
        backgroundColor: 'rgba(255, 255, 255, 0.14)',
    },
    roleText: {
        marginLeft: 6,
        fontSize: 12.5,
        fontWeight: '600',
        color: '#FFFFFF',
    },

    /* ---------- Seções ---------- */
    section: {
        marginTop: 24,
    },
    sectionLabel: {
        marginBottom: 8,
        marginLeft: 4,
        fontSize: 12,
        fontWeight: '600',
        color: '#93A399',
        letterSpacing: 0.8,
        textTransform: 'uppercase',
    },
    group: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#DCE2DD',
        overflow: 'hidden',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
    },
    rowDivider: {
        borderBottomWidth: 1,
        borderBottomColor: '#EFF0EE',
    },
    rowPressed: {
        backgroundColor: '#EFF0EE',
    },
    rowIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EEF4F0',
    },
    rowLabel: {
        flex: 1,
        marginLeft: 14,
        fontSize: 15.5,
        fontWeight: '500',
        color: '#1D3329',
    },

    /* ---------- Sair da conta ---------- */
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 54,
        marginTop: 40,
        borderRadius: 16,
        backgroundColor: '#FCE8E8',
        borderWidth: 1,
        borderColor: '#F0C4C4',
    },
    logoutButtonPressed: {
        backgroundColor: '#FCE8E8',
    },
    logoutText: {
        marginLeft: 10,
        fontSize: 16,
        fontWeight: '600',
        color: '#B54A4A',
    },
});

export default styles;