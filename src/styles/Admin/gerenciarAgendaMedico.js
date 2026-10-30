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
        marginBottom: 22,
        gap: 12,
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
        fontSize: 23,
        fontWeight: "800",
        color: "#0F172A",
        letterSpacing: -0.5,
    },

    subtitle: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 4,
        lineHeight: 19,
    },

    // Médico
    doctorCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E8EDF4",
        marginBottom: 20,
    },

    doctorAvatar: {
        width: 54,
        height: 54,
        borderRadius: 17,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },

    doctorInfo: {
        flex: 1,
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
        fontSize: 13,
        color: "#64748B",
    },

    crm: {
        fontSize: 12,
        color: "#94A3B8",
    },

    doctorBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: "#F0FDF4",
        paddingHorizontal: 8,
        paddingVertical: 6,
        borderRadius: 9,
        alignSelf: "flex-start",
    },

    doctorBadgeText: {
        fontSize: 10,
        fontWeight: "700",
        color: "#15803D",
    },

    // Indicadores
    statsContainer: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 28,
    },

    statCard: {
        flex: 1,
        minWidth: 0,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E8EDF4",
        paddingVertical: 14,
        paddingHorizontal: 10,
    },

    statIconBlue: {
        width: 34,
        height: 34,
        borderRadius: 11,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },

    statIconGreen: {
        width: 34,
        height: 34,
        borderRadius: 11,
        backgroundColor: "#F0FDF4",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },

    statIconGray: {
        width: 34,
        height: 34,
        borderRadius: 11,
        backgroundColor: "#F1F5F9",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },

    statNumber: {
        fontSize: 23,
        fontWeight: "800",
        color: "#0F172A",
        marginBottom: 3,
    },

    statLabel: {
        fontSize: 11,
        color: "#64748B",
        fontWeight: "500",
    },

    // Seção e botão
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        marginBottom: 17,
    },

    sectionTitleContainer: {
        flex: 1,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "800",
        color: "#0F172A",
    },

    sectionDescription: {
        fontSize: 12,
        color: "#64748B",
        marginTop: 5,
        lineHeight: 18,
    },

    addButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        backgroundColor: "#2563EB",
        paddingHorizontal: 12,
        height: 42,
        borderRadius: 12,
    },

    addButtonText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#FFFFFF",
    },

    // Filtros
    filters: {
        flexDirection: "row",
        gap: 9,
        marginBottom: 17,
    },

    filterButton: {
        paddingHorizontal: 17,
        paddingVertical: 10,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        backgroundColor: "#FFFFFF",
    },

    filterButtonActive: {
        backgroundColor: "#2563EB",
        borderColor: "#2563EB",
    },

    filterText: {
        fontSize: 12,
        color: "#64748B",
        fontWeight: "600",
    },

    filterTextActive: {
        color: "#FFFFFF",
    },

    // Cards de disponibilidade
    availabilityCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
        padding: 16,
        borderWidth: 1,
        borderColor: "#E8EDF4",
        marginBottom: 14,
    },

    availabilityTop: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    dayContainer: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        gap: 12,
    },

    dayBadge: {
        width: 47,
        height: 47,
        borderRadius: 14,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
    },

    dayBadgeInactive: {
        backgroundColor: "#F1F5F9",
    },

    dayBadgeText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#2563EB",
    },

    dayBadgeTextInactive: {
        color: "#94A3B8",
    },

    dayInfo: {
        flex: 1,
        gap: 7,
    },

    dayName: {
        fontSize: 15,
        fontWeight: "700",
        color: "#0F172A",
    },

    statusBadge: {
        alignSelf: "flex-start",
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },

    statusActive: {
        backgroundColor: "#F0FDF4",
    },

    statusInactive: {
        backgroundColor: "#F1F5F9",
    },

    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },

    statusDotActive: {
        backgroundColor: "#16A34A",
    },

    statusDotInactive: {
        backgroundColor: "#94A3B8",
    },

    statusText: {
        fontSize: 10,
        fontWeight: "700",
    },

    statusTextActive: {
        color: "#15803D",
    },

    statusTextInactive: {
        color: "#64748B",
    },

    moreButton: {
        width: 34,
        height: 38,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
    },

    cardDivider: {
        height: 1,
        backgroundColor: "#EEF2F7",
        marginVertical: 15,
    },

    // Horários
    timeRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 15,
    },

    timeIcon: {
        width: 37,
        height: 37,
        borderRadius: 11,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
    },

    timeInfo: {
        flex: 1,
        gap: 4,
    },

    timeLabel: {
        fontSize: 11,
        color: "#64748B",
    },

    timeValue: {
        fontSize: 17,
        fontWeight: "800",
        color: "#0F172A",
    },

    detailsRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 13,
        marginBottom: 17,
    },

    detailItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },

    detailText: {
        fontSize: 11,
        color: "#64748B",
        fontWeight: "500",
    },

    // Ações
    cardActions: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        borderTopWidth: 1,
        borderTopColor: "#EEF2F7",
        paddingTop: 14,
    },

    editButton: {
        flex: 1,
        height: 42,
        borderRadius: 11,
        borderWidth: 1,
        borderColor: "#BFDBFE",
        backgroundColor: "#F8FBFF",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
    },

    editButtonText: {
        color: "#2563EB",
        fontSize: 13,
        fontWeight: "700",
    },

    statusActionButton: {
        flex: 1,
        height: 42,
        borderRadius: 11,
        alignItems: "center",
        justifyContent: "center",
    },

    deactivateButton: {
        backgroundColor: "#FEF2F2",
    },

    activateButton: {
        backgroundColor: "#F0FDF4",
    },

    statusActionText: {
        fontSize: 13,
        fontWeight: "700",
    },

    deactivateText: {
        color: "#DC2626",
    },

    activateText: {
        color: "#15803D",
    },

    // Estado vazio
    emptyState: {
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        borderStyle: "dashed",
        alignItems: "center",
        padding: 28,
        marginBottom: 16,
    },

    emptyTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "#334155",
        marginTop: 13,
        textAlign: "center",
    },

    emptyDescription: {
        fontSize: 12,
        color: "#94A3B8",
        textAlign: "center",
        marginTop: 6,
        lineHeight: 18,
    },

    // Bloqueios
    blockCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E8EDF4",
        borderRadius: 16,
        padding: 15,
        marginTop: 7,
        gap: 12,
    },

    blockIcon: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
    },

    blockInfo: {
        flex: 1,
    },

    blockTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "#0F172A",
    },

    blockDescription: {
        fontSize: 11,
        color: "#64748B",
        marginTop: 5,
        lineHeight: 16,
    },

    // Rodapé
    footerNote: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 9,
        marginTop: 20,
        paddingHorizontal: 3,
    },

    footerNoteText: {
        flex: 1,
        fontSize: 11,
        color: "#64748B",
        lineHeight: 17,
    },


    // Modal de confirmação de desativação
    confirmOverlay: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 100,
        elevation: 20,
        justifyContent: "flex-end",
    },

    confirmBackdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(15, 23, 42, 0.48)",
    },

    confirmModal: {
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 28,
        alignItems: "center",
    },

    confirmHandle: {
        width: 42,
        height: 4,
        borderRadius: 4,
        backgroundColor: "#DCE3ED",
        marginBottom: 18,
    },

    confirmIcon: {
        width: 54,
        height: 54,
        borderRadius: 18,
        backgroundColor: "#FEF2F2",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 15,
    },

    confirmTitle: {
        fontSize: 17,
        fontWeight: "800",
        color: "#0F172A",
        textAlign: "center",
        marginBottom: 9,
    },

    confirmDescription: {
        fontSize: 13,
        lineHeight: 20,
        color: "#64748B",
        textAlign: "center",
        marginBottom: 22,
        paddingHorizontal: 4,
    },

    confirmHighlight: {
        fontWeight: "700",
        color: "#334155",
    },

    confirmActions: {
        flexDirection: "row",
        gap: 10,
        width: "100%",
    },

    confirmCancelButton: {
        flex: 1,
        height: 47,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    confirmCancelText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#475569",
    },

    confirmDeleteButton: {
        flex: 1,
        height: 47,
        borderRadius: 13,
        backgroundColor: "#DC2626",
        alignItems: "center",
        justifyContent: "center",
    },

    confirmDeleteText: {
        fontSize: 13,
        fontWeight: "800",
        color: "#FFFFFF",
    },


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

    errorContent: {
        flex: 1,
        gap: 6,
    },

    errorText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 18,
        color: "#B91C1C",
    },

    errorTextBlock: {
        fontSize: 12,
        lineHeight: 18,
        color: "#B91C1C",
    },

    retryText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#B91C1C",
        textDecorationLine: "underline",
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

    processing: {
        opacity: 0.6,
    },

    confirmActivateButton: {
        backgroundColor: "#16A34A",
    },


    // Abas (Disponibilidades / Bloqueios)
    tabs: {
        flexDirection: "row",
        gap: 4,
        padding: 4,
        borderRadius: 15,
        backgroundColor: "#F1F5F9",
        marginBottom: 24,
    },

    tabButton: {
        flex: 1,
        height: 42,
        borderRadius: 11,
        borderWidth: 1,
        borderColor: "transparent",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
    },

    tabButtonActive: {
        backgroundColor: "#FFFFFF",
        borderColor: "#E2E8F0",
    },

    tabText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#64748B",
    },

    tabTextActive: {
        fontWeight: "800",
        color: "#2563EB",
    },

    // Data do bloqueio (dentro do dayBadge)
    blockDayNumber: {
        fontSize: 17,
        fontWeight: "800",
        color: "#2563EB",
        lineHeight: 20,
    },

    blockMonthText: {
        fontSize: 9,
        fontWeight: "800",
        color: "#2563EB",
        letterSpacing: 0.4,
    },

});

export default styles;