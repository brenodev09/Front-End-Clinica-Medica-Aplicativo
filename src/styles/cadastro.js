import { StyleSheet } from 'react-native';

import { cores } from '../theme';

/* Paleta: marca #2B5443 · marca profundo #2B5443 · branco · cinzas suaves */

const styles = StyleSheet.create({
    /* ---------- Estrutura ---------- */
    screen: {
        flex: 1,
        backgroundColor: '#EFF0EE',
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 32,
    },

    /* ---------- Cabeçalho ---------- */
    header: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: 64,
        backgroundColor: cores.verde,
        overflow: 'hidden',
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
    },

    /* ---------- Card ---------- */
    card: {
        marginTop: -40,
        marginHorizontal: 20,
        paddingTop: 28,
        paddingBottom: 24,
        paddingHorizontal: 22,
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        shadowColor: '#2B5443',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
        elevation: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1D3329',
        letterSpacing: -0.4,
    },
    subtitle: {
        marginTop: 6,
        marginBottom: 24,
        fontSize: 14,
        lineHeight: 21,
        color: '#6B7D73',
    },

    /* ---------- Campos ---------- */
    fieldBlock: {
        marginBottom: 16,
    },
    fieldLabel: {
        marginBottom: 8,
        marginLeft: 4,
        fontSize: 13,
        fontWeight: '600',
        color: '#4F6158',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 56,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1.5,
        borderColor: '#DCE2DD',
        borderRadius: 18,
    },
    input: {
        flex: 1,
        height: '100%',
        marginLeft: 12,
        fontSize: 15,
        color: '#1D3329',
    },

    /* ---------- Botão principal ---------- */
    button: {
        width: '100%',
        height: 58,
        marginTop: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2B5443',
        borderRadius: 50,
        shadowColor: '#2B5443',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.35,
        shadowRadius: 16,
        elevation: 8,
    },
    buttonText: {
        fontSize: 17,
        fontWeight: '700',
        color: '#FBE3B8',
        letterSpacing: 0.3,
    },

    /* ---------- Rodapé ---------- */

    footer: {
        marginTop: 28,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },

    footerText: {
        fontSize: 15,
        color: "#6B7D73",
    },

    footerButton: {
        paddingVertical: 7,
        // paddingHorizontal: 12,
        // borderRadius: 2,
    },

    footerButtonText: {
        fontSize: 15.5,
        fontWeight: "700",
        color: '#2B5443',
    },

    // estilos de erro no formulario
    inputRowError: {
        borderColor: '#F0C4C4',
        backgroundColor: '#FCE8E8',
    },
    fieldErrorText: {
        marginTop: 6,
        marginLeft: 4,
        fontSize: 12.5,
        color: '#B54A4A',
    },
    formError: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        padding: 12,
        borderRadius: 14,
        backgroundColor: '#FCE8E8',
    },
    formErrorText: {
        flex: 1,
        marginLeft: 8,
        fontSize: 13,
        color: '#B54A4A',
    },
    buttonDisabled: {
        opacity: 0.7,
    },

});



export default styles;