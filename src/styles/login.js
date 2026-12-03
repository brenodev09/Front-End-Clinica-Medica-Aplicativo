import { StyleSheet } from 'react-native';

import { cores } from '../theme';

/* Login — verde Acolhe: topo escuro com a logo e folha cinza arredondada */

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: cores.verde,
    },
    scrollContent: {
        flexGrow: 1,
    },

    /* ---------- Topo ---------- */
    header: {
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingHorizontal: 24,
        paddingBottom: 40,
        overflow: 'hidden',
    },
    titulo: {
        marginTop: 20,
        fontSize: 28,
        fontWeight: '700',
        color: cores.dourado,
        letterSpacing: -0.3,
        textAlign: 'center',
    },
    subtitulo: {
        marginTop: 8,
        fontSize: 15,
        color: '#FBE3B8',
        textAlign: 'center',
    },

    /* ---------- Folha ---------- */
    sheet: {
        flex: 1,
        paddingTop: 32,
        paddingHorizontal: 20,
        paddingBottom: 32,
        backgroundColor: '#EAEBEA',
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
    },
    sheetInner: {
        width: '100%',
        maxWidth: 440,
        alignSelf: 'center',
    },

    /* ---------- Campos ---------- */
    fieldBlock: {
        marginBottom: 16,
    },
    fieldLabel: {
        marginBottom: 8,
        marginLeft: 4,
        fontSize: 15,
        fontWeight: '500',
        color: cores.verde,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 54,
        paddingHorizontal: 16,
        backgroundColor: cores.branco,
        borderWidth: 1,
        borderColor: cores.borda,
        borderRadius: 14,
    },
    input: {
        flex: 1,
        height: '100%',
        fontSize: 15,
        color: cores.textoForte,
    },

    /* ---------- Esqueci a senha ---------- */
    forgotButton: {
        alignSelf: 'flex-end',
        marginTop: -4,
        paddingVertical: 4,
        paddingHorizontal: 4,
    },
    forgotText: {
        fontSize: 13,
        fontWeight: '700',
        color: cores.verde,
        textDecorationLine: 'underline',
    },

    /* ---------- Botão principal ---------- */
    button: {
        width: '100%',
        height: 56,
        marginTop: 24,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: cores.verde,
        borderRadius: 30,
    },
    buttonText: {
        fontSize: 17,
        fontWeight: '600',
        color: cores.creme,
        letterSpacing: 0.3,
    },

    /* ---------- Rodapé ---------- */
    footer: {
        marginTop: 36,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    footerText: {
        fontSize: 15,
        color: cores.texto,
    },
    footerButton: {
        paddingVertical: 6,
    },
    footerButtonText: {
        fontSize: 15,
        fontWeight: '700',
        color: cores.verde,
        textDecorationLine: 'underline',
    },
    footerButtonPressed: {
        opacity: 0.6,
    },
});

export default styles;
