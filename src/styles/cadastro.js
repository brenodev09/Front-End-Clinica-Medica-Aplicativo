import { StyleSheet } from 'react-native';

/* Paleta: azul #1E6BFF · azul profundo #0B3FA8 · branco · cinzas suaves */

const styles = StyleSheet.create({
    /* ---------- Estrutura ---------- */
    screen: {
        flex: 1,
        backgroundColor: '#F3F6FB',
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
        paddingBottom: 56,
        overflow: 'hidden',
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
    },
    circleLarge: {
        position: 'absolute',
        top: -70,
        right: -60,
        width: 220,
        height: 220,
        borderRadius: 110,
        backgroundColor: 'rgba(255, 255, 255, 0.10)',
    },
    circleSmall: {
        position: 'absolute',
        top: 70,
        left: -50,
        width: 130,
        height: 130,
        borderRadius: 65,
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
    },

    /* ---------- Ilustração do médico ---------- */
    doctorWrapper: {
        width: 160,
        height: 150,
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    doctorHalo: {
        position: 'absolute',
        bottom: -30,
        width: 170,
        height: 170,
        borderRadius: 85,
        backgroundColor: 'rgba(255, 255, 255, 0.16)',
    },
    doctorHead: {
        width: 66,
        height: 66,
        borderRadius: 33,
        backgroundColor: '#F6CBA8',
        overflow: 'hidden',
        alignItems: 'center',
        zIndex: 2,
    },
    doctorHair: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 66,
        height: 26,
        backgroundColor: '#1F2D4A',
    },
    doctorEyeLeft: {
        position: 'absolute',
        top: 36,
        left: 20,
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#1F2D4A',
    },
    doctorEyeRight: {
        position: 'absolute',
        top: 36,
        right: 20,
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#1F2D4A',
    },
    doctorSmile: {
        position: 'absolute',
        top: 46,
        width: 16,
        height: 8,
        borderBottomWidth: 2,
        borderBottomColor: '#C98563',
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8,
    },
    doctorBody: {
        width: 132,
        height: 78,
        marginTop: -6,
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 66,
        borderTopRightRadius: 66,
        overflow: 'hidden',
    },
    doctorShirt: {
        width: 34,
        height: 56,
        marginTop: 6,
        backgroundColor: '#CFE3FF',
        borderBottomLeftRadius: 17,
        borderBottomRightRadius: 17,
    },
    doctorStethoscope: {
        position: 'absolute',
        top: 32,
        left: 26,
    },
    doctorBadge: {
        position: 'absolute',
        top: 38,
        right: 24,
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1E6BFF',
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
        shadowColor: '#0B3FA8',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
        elevation: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#0F1B33',
        letterSpacing: -0.4,
    },
    subtitle: {
        marginTop: 6,
        marginBottom: 24,
        fontSize: 14,
        lineHeight: 21,
        color: '#6B7A90',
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
        color: '#3A4A63',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 56,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1.5,
        borderColor: '#E3E8F0',
        borderRadius: 18,
    },
    input: {
        flex: 1,
        height: '100%',
        marginLeft: 12,
        fontSize: 15,
        color: '#0F1B33',
    },

    /* ---------- Botão principal ---------- */
    button: {
        width: '100%',
        height: 58,
        marginTop: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1E6BFF',
        borderRadius: 50,
        shadowColor: '#1E6BFF',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.35,
        shadowRadius: 16,
        elevation: 8,
    },
    buttonText: {
        fontSize: 17,
        fontWeight: '700',
        color: '#FFFFFF',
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
        color: "#6B7A90",
    },

    footerButton: {
        paddingVertical: 7,
        // paddingHorizontal: 12,
        // borderRadius: 2,
    },

    footerButtonText: {
        fontSize: 15.5,
        fontWeight: "700",
        color: '#1E6BFF',
    },

    // estilos de erro no formulario
    inputRowError: {
        borderColor: '#F0A3AC',
        backgroundColor: '#FFF7F8',
    },
    fieldErrorText: {
        marginTop: 6,
        marginLeft: 4,
        fontSize: 12.5,
        color: '#D93D4F',
    },
    formError: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        padding: 12,
        borderRadius: 14,
        backgroundColor: '#FFF1F2',
    },
    formErrorText: {
        flex: 1,
        marginLeft: 8,
        fontSize: 13,
        color: '#C2303F',
    },
    buttonDisabled: {
        opacity: 0.7,
    },

});



export default styles;