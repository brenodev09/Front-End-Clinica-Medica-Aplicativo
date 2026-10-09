import { StyleSheet } from 'react-native';

/* Paleta: fundo #F8FAFC · azul principal #2563EB · superfícies brancas
   textos em cinza (#0F172A, #475569, #64748B, #94A3B8) · vermelho #DC2626 */

const styles = StyleSheet.create({
    /* ---------- Estrutura ---------- */
    screen: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    content: {
        width: '100%',
        maxWidth: 560,
        alignSelf: 'center',
        paddingHorizontal: 20,
    },

    /* ---------- Cabeçalho ---------- */
    title: {
        fontSize: 26,
        fontWeight: '700',
        color: '#0F172A',
        letterSpacing: -0.4,
    },

    /* ---------- Identificação ---------- */
    identity: {
        alignItems: 'center',
        marginTop: 28,
        marginBottom: 8,
    },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#DBEAFE',
        borderWidth: 4,
        borderColor: '#FFFFFF',
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 3,
    },
    avatarImage: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: '#DBEAFE',
        borderWidth: 4,
        borderColor: '#FFFFFF',
    },
    avatarText: {
        fontSize: 30,
        fontWeight: '700',
        color: '#2563EB',
        letterSpacing: 0.5,
    },
    name: {
        marginTop: 14,
        maxWidth: '100%',
        fontSize: 20,
        fontWeight: '700',
        color: '#0F172A',
        letterSpacing: -0.2,
    },
    email: {
        marginTop: 3,
        maxWidth: '100%',
        fontSize: 14,
        color: '#64748B',
    },
    roleBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: 999,
        backgroundColor: '#EFF6FF',
        borderWidth: 1,
        borderColor: '#DBEAFE',
    },
    roleText: {
        marginLeft: 6,
        fontSize: 12.5,
        fontWeight: '600',
        color: '#2563EB',
    },

    /* ---------- Seções ---------- */
    section: {
        marginTop: 28,
    },
    sectionLabel: {
        marginBottom: 8,
        marginLeft: 4,
        fontSize: 12,
        fontWeight: '600',
        color: '#94A3B8',
        letterSpacing: 0.8,
        textTransform: 'uppercase',
    },
    group: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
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
        borderBottomColor: '#F1F5F9',
    },
    rowPressed: {
        backgroundColor: '#F8FAFC',
    },
    rowIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EFF6FF',
    },
    rowLabel: {
        flex: 1,
        marginLeft: 14,
        fontSize: 15.5,
        fontWeight: '500',
        color: '#1E293B',
    },

    /* ---------- Sair da conta ---------- */
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 54,
        marginTop: 40,
        borderRadius: 16,
        backgroundColor: '#FEF2F2',
        borderWidth: 1,
        borderColor: '#FECACA',
    },
    logoutButtonPressed: {
        backgroundColor: '#FEE2E2',
    },
    logoutText: {
        marginLeft: 10,
        fontSize: 16,
        fontWeight: '600',
        color: '#DC2626',
    },
});

export default styles;