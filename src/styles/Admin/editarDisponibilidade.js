import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#EFF0EE",
    },

    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 32,
    },

    // Cabeçalho
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginBottom: 23,
    },

    backButton: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#DCE2DD",
        alignItems: "center",
        justifyContent: "center",
    },

    headerText: {
        flex: 1,
    },

    title: {
        fontSize: 21,
        fontWeight: "800",
        color: "#1D3329",
        letterSpacing: -0.5,
    },

    subtitle: {
        fontSize: 12,
        color: "#6B7D73",
        marginTop: 5,
        lineHeight: 18,
    },

    // Médico
    doctorCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 13,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#DCE2DD",
        borderRadius: 17,
        padding: 16,
        marginBottom: 17,
    },

    doctorAvatar: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: "#EEF4F0",
        alignItems: "center",
        justifyContent: "center",
    },

    doctorInfo: {
        flex: 1,
    },

    fieldLabel: {
        fontSize: 9,
        fontWeight: "800",
        color: "#93A399",
        letterSpacing: 0.8,
        marginBottom: 5,
    },

    doctorName: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1D3329",
        marginBottom: 5,
    },

    specialtyRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        marginBottom: 4,
    },

    doctorSpecialty: {
        fontSize: 12,
        color: "#6B7D73",
    },

    crm: {
        fontSize: 11,
        color: "#93A399",
    },

    // Aviso de edição
    editInfoBanner: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 11,
        backgroundColor: "#EEF4F0",
        borderWidth: 1,
        borderColor: "#E3EEE6",
        borderRadius: 15,
        padding: 14,
        marginBottom: 27,
    },

    editInfoIcon: {
        width: 35,
        height: 35,
        borderRadius: 11,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    editInfoContent: {
        flex: 1,
    },

    editInfoTitle: {
        fontSize: 12,
        fontWeight: "800",
        color: "#2B5443",
    },

    editInfoDescription: {
        fontSize: 11,
        color: "#4F6158",
        lineHeight: 17,
        marginTop: 5,
    },

    // Cabeçalho das seções
    sectionHeading: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 11,
        marginBottom: 14,
    },

    stepNumber: {
        width: 35,
        height: 35,
        borderRadius: 11,
        backgroundColor: "#E3EEE6",
        alignItems: "center",
        justifyContent: "center",
    },

    stepNumberText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#2B5443",
    },

    sectionHeadingText: {
        flex: 1,
        paddingTop: 1,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "800",
        color: "#1D3329",
    },

    sectionDescription: {
        fontSize: 12,
        color: "#6B7D73",
        marginTop: 4,
        lineHeight: 18,
    },

    sectionCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#DCE2DD",
        borderRadius: 17,
        padding: 16,
        marginBottom: 26,
    },

    // Dias da semana
    daysGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        justifyContent: "space-between",
    },

    dayButton: {
        width: "22%",
        minWidth: 52,
        height: 58,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: "#DCE2DD",
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },

    dayButtonSelected: {
        backgroundColor: "#2B5443",
        borderColor: "#2B5443",
    },

    dayButtonText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#4F6158",
    },

    dayButtonTextSelected: {
        color: "#FFFFFF",
    },

    dayCheck: {
        position: "absolute",
        top: 4,
        right: 4,
        width: 15,
        height: 15,
        borderRadius: 5,
        backgroundColor: "rgba(255,255,255,0.24)",
        alignItems: "center",
        justifyContent: "center",
    },

    selectionHint: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 7,
        marginTop: 16,
        paddingTop: 13,
        borderTopWidth: 1,
        borderTopColor: "#EFF0EE",
    },

    selectionHintText: {
        flex: 1,
        fontSize: 11,
        color: "#6B7D73",
        lineHeight: 17,
    },

    // Horários
    timeFields: {
        flexDirection: "row",
        gap: 12,
    },

    timeField: {
        flex: 1,
        minWidth: 0,
    },

    inputLabel: {
        fontSize: 11,
        fontWeight: "600",
        color: "#4F6158",
        marginBottom: 9,
    },

    timeInputContainer: {
        height: 49,
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        borderWidth: 1,
        borderColor: "#C9D4CC",
        borderRadius: 12,
        paddingHorizontal: 10,
        backgroundColor: "#FFFFFF",
    },

    timeInput: {
        flex: 1,
        minWidth: 0,
        paddingVertical: 0,
        fontSize: 15,
        fontWeight: "700",
        color: "#1D3329",
    },

    inputHelper: {
        fontSize: 11,
        color: "#93A399",
        marginTop: 12,
        lineHeight: 17,
    },

    // Duração e intervalo
    optionHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 11,
        marginBottom: 15,
    },

    optionIcon: {
        width: 39,
        height: 39,
        borderRadius: 12,
        backgroundColor: "#EEF4F0",
        alignItems: "center",
        justifyContent: "center",
    },

    optionHeaderText: {
        flex: 1,
    },

    optionTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: "#1D3329",
    },

    optionDescription: {
        fontSize: 11,
        color: "#6B7D73",
        marginTop: 4,
        lineHeight: 16,
    },

    optionsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },

    optionButton: {
        minHeight: 40,
        minWidth: 57,
        paddingHorizontal: 11,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: "#DCE2DD",
        borderRadius: 11,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    optionButtonSelected: {
        backgroundColor: "#EEF4F0",
        borderColor: "#2B5443",
    },

    optionButtonText: {
        fontSize: 11,
        fontWeight: "600",
        color: "#6B7D73",
    },

    optionButtonTextSelected: {
        color: "#2B5443",
        fontWeight: "800",
    },

    innerDivider: {
        height: 1,
        backgroundColor: "#E8ECE8",
        marginVertical: 21,
    },

    // Resumo
    summaryCard: {
        backgroundColor: "#EEF4F0",
        borderWidth: 1,
        borderColor: "#E3EEE6",
        borderRadius: 17,
        padding: 16,
        marginBottom: 20,
    },

    summaryHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 11,
    },

    summaryIcon: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    summaryHeaderText: {
        flex: 1,
    },

    summaryTitle: {
        fontSize: 14,
        fontWeight: "800",
        color: "#2B5443",
    },

    summarySubtitle: {
        fontSize: 11,
        color: "#2B5443",
        marginTop: 4,
    },

    summaryDivider: {
        height: 1,
        backgroundColor: "#E3EEE6",
        marginVertical: 15,
    },

    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 12,
        marginBottom: 12,
    },

    summaryLabel: {
        flex: 1,
        fontSize: 12,
        color: "#4F6158",
    },

    summaryValue: {
        flex: 1.2,
        fontSize: 12,
        fontWeight: "700",
        color: "#2B5443",
        textAlign: "right",
    },

    // Botões
    saveButton: {
        minHeight: 51,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
        backgroundColor: "#2B5443",
        borderRadius: 13,
        marginBottom: 11,
        paddingHorizontal: 15,
    },

    saveButtonText: {
        fontSize: 14,
        fontWeight: "800",
        color: '#FBE3B8',
    },

    cancelButton: {
        minHeight: 47,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 13,
        borderWidth: 1,
        borderColor: "#DCE2DD",
        backgroundColor: "#FFFFFF",
    },

    cancelButtonText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#4F6158",
    },

    // Aviso inferior
    footerNote: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 8,
        marginTop: 20,
        paddingHorizontal: 3,
    },

    footerNoteText: {
        flex: 1,
        fontSize: 11,
        lineHeight: 17,
        color: "#6B7D73",
    },

    // Mensagens e estados da integração com a API
    errorBox: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 8,
        backgroundColor: "#FCE8E8",
        borderWidth: 1,
        borderColor: "#F0C4C4",
        borderRadius: 12,
        padding: 12,
        marginBottom: 14,
    },

    errorText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 18,
        color: "#B54A4A",
    },

    disabled: {
        opacity: 0.6,
    },

    warningBox: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 8,
        backgroundColor: "#F7ECD9",
        borderWidth: 1,
        borderColor: "#EBCFB0",
        borderRadius: 12,
        padding: 12,
        marginBottom: 20,
    },

    warningText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 18,
        color: "#8A5F28",
    },

    loadingBox: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 48,
        gap: 12,
    },

    loadingText: {
        fontSize: 13,
        color: "#6B7D73",
    },

    deactivateButton: {
        minHeight: 47,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: "#F0C4C4",
        backgroundColor: "#FCE8E8",
        marginBottom: 11,
    },

    deactivateButtonText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#B54A4A",
    },

    confirmBox: {
        borderWidth: 1,
        borderColor: "#F0C4C4",
        backgroundColor: "#FCE8E8",
        borderRadius: 13,
        padding: 14,
        marginBottom: 11,
        gap: 12,
    },

    confirmText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#8F3A3A",
        textAlign: "center",
    },

    confirmActions: {
        flexDirection: "row",
        gap: 10,
    },

    confirmKeep: {
        flex: 1,
        minHeight: 44,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#DCE2DD",
        backgroundColor: "#FFFFFF",
    },

    confirmKeepText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#4F6158",
    },

    confirmDeactivate: {
        flex: 1,
        minHeight: 44,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        backgroundColor: "#B54A4A",
    },

    confirmDeactivateText: {
        fontSize: 13,
        fontWeight: "800",
        color: '#FBE3B8',
    },
});

export default styles;