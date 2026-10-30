import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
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
        borderColor: "#E2E8F0",
        alignItems: "center",
        justifyContent: "center",
    },

    headerText: {
        flex: 1,
    },

    title: {
        fontSize: 21,
        fontWeight: "800",
        color: "#0F172A",
        letterSpacing: -0.5,
    },

    subtitle: {
        fontSize: 12,
        color: "#64748B",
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
        borderColor: "#E8EDF4",
        borderRadius: 17,
        padding: 16,
        marginBottom: 17,
    },

    doctorAvatar: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
    },

    doctorInfo: {
        flex: 1,
    },

    fieldLabel: {
        fontSize: 9,
        fontWeight: "800",
        color: "#94A3B8",
        letterSpacing: 0.8,
        marginBottom: 5,
    },

    doctorName: {
        fontSize: 16,
        fontWeight: "700",
        color: "#0F172A",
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
        color: "#64748B",
    },

    crm: {
        fontSize: 11,
        color: "#94A3B8",
    },

    // Aviso de edição
    editInfoBanner: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 11,
        backgroundColor: "#EFF6FF",
        borderWidth: 1,
        borderColor: "#DBEAFE",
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
        color: "#1E40AF",
    },

    editInfoDescription: {
        fontSize: 11,
        color: "#475569",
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
        backgroundColor: "#DBEAFE",
        alignItems: "center",
        justifyContent: "center",
    },

    stepNumberText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#2563EB",
    },

    sectionHeadingText: {
        flex: 1,
        paddingTop: 1,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "800",
        color: "#0F172A",
    },

    sectionDescription: {
        fontSize: 12,
        color: "#64748B",
        marginTop: 4,
        lineHeight: 18,
    },

    sectionCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E8EDF4",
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
        borderColor: "#E2E8F0",
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },

    dayButtonSelected: {
        backgroundColor: "#2563EB",
        borderColor: "#2563EB",
    },

    dayButtonText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#475569",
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
        borderTopColor: "#F1F5F9",
    },

    selectionHintText: {
        flex: 1,
        fontSize: 11,
        color: "#64748B",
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
        color: "#475569",
        marginBottom: 9,
    },

    timeInputContainer: {
        height: 49,
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        borderWidth: 1,
        borderColor: "#CBD5E1",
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
        color: "#0F172A",
    },

    inputHelper: {
        fontSize: 11,
        color: "#94A3B8",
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
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
    },

    optionHeaderText: {
        flex: 1,
    },

    optionTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: "#0F172A",
    },

    optionDescription: {
        fontSize: 11,
        color: "#64748B",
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
        borderColor: "#E2E8F0",
        borderRadius: 11,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    optionButtonSelected: {
        backgroundColor: "#EFF6FF",
        borderColor: "#2563EB",
    },

    optionButtonText: {
        fontSize: 11,
        fontWeight: "600",
        color: "#64748B",
    },

    optionButtonTextSelected: {
        color: "#2563EB",
        fontWeight: "800",
    },

    innerDivider: {
        height: 1,
        backgroundColor: "#EEF2F7",
        marginVertical: 21,
    },

    // Resumo
    summaryCard: {
        backgroundColor: "#EFF6FF",
        borderWidth: 1,
        borderColor: "#DBEAFE",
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
        color: "#1E3A8A",
    },

    summarySubtitle: {
        fontSize: 11,
        color: "#3B82F6",
        marginTop: 4,
    },

    summaryDivider: {
        height: 1,
        backgroundColor: "#DBEAFE",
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
        color: "#475569",
    },

    summaryValue: {
        flex: 1.2,
        fontSize: 12,
        fontWeight: "700",
        color: "#1E3A8A",
        textAlign: "right",
    },

    // Botões
    saveButton: {
        minHeight: 51,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
        backgroundColor: "#2563EB",
        borderRadius: 13,
        marginBottom: 11,
        paddingHorizontal: 15,
    },

    saveButtonText: {
        fontSize: 14,
        fontWeight: "800",
        color: "#FFFFFF",
    },

    cancelButton: {
        minHeight: 47,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 13,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        backgroundColor: "#FFFFFF",
    },

    cancelButtonText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#475569",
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
        color: "#64748B",
    },

    // Mensagens e estados da integração com a API
    errorBox: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 8,
        backgroundColor: "#FEF2F2",
        borderWidth: 1,
        borderColor: "#FECACA",
        borderRadius: 12,
        padding: 12,
        marginBottom: 14,
    },

    errorText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 18,
        color: "#B91C1C",
    },

    disabled: {
        opacity: 0.6,
    },

    warningBox: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 8,
        backgroundColor: "#FFFBEB",
        borderWidth: 1,
        borderColor: "#FDE68A",
        borderRadius: 12,
        padding: 12,
        marginBottom: 20,
    },

    warningText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 18,
        color: "#92400E",
    },

    loadingBox: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 48,
        gap: 12,
    },

    loadingText: {
        fontSize: 13,
        color: "#64748B",
    },

    deactivateButton: {
        minHeight: 47,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: "#FECACA",
        backgroundColor: "#FEF2F2",
        marginBottom: 11,
    },

    deactivateButtonText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#DC2626",
    },

    confirmBox: {
        borderWidth: 1,
        borderColor: "#FECACA",
        backgroundColor: "#FEF2F2",
        borderRadius: 13,
        padding: 14,
        marginBottom: 11,
        gap: 12,
    },

    confirmText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#991B1B",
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
        borderColor: "#E2E8F0",
        backgroundColor: "#FFFFFF",
    },

    confirmKeepText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#475569",
    },

    confirmDeactivate: {
        flex: 1,
        minHeight: 44,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        backgroundColor: "#DC2626",
    },

    confirmDeactivateText: {
        fontSize: 13,
        fontWeight: "800",
        color: "#FFFFFF",
    },
});

export default styles;