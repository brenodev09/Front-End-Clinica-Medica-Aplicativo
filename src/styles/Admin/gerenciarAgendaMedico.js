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
        marginBottom: 22,
        gap: 12,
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
        fontSize: 23,
        fontWeight: "800",
        color: "#1D3329",
        letterSpacing: -0.5,
    },

    subtitle: {
        fontSize: 13,
        color: "#6B7D73",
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
        borderColor: "#DCE2DD",
        marginBottom: 20,
    },

    doctorAvatar: {
        width: 54,
        height: 54,
        borderRadius: 17,
        backgroundColor: "#EEF4F0",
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
        fontSize: 13,
        color: "#6B7D73",
    },

    crm: {
        fontSize: 12,
        color: "#93A399",
    },

    doctorBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: "#E3EEE6",
        paddingHorizontal: 8,
        paddingVertical: 6,
        borderRadius: 9,
        alignSelf: "flex-start",
    },

    doctorBadgeText: {
        fontSize: 10,
        fontWeight: "700",
        color: "#2B5443",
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
        borderColor: "#DCE2DD",
        paddingVertical: 14,
        paddingHorizontal: 10,
    },

    statIconBrand: {
        width: 34,
        height: 34,
        borderRadius: 11,
        backgroundColor: "#EEF4F0",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },

    statIconGreen: {
        width: 34,
        height: 34,
        borderRadius: 11,
        backgroundColor: "#E3EEE6",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },

    statIconGray: {
        width: 34,
        height: 34,
        borderRadius: 11,
        backgroundColor: "#EFF0EE",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },

    statNumber: {
        fontSize: 23,
        fontWeight: "800",
        color: "#1D3329",
        marginBottom: 3,
    },

    statLabel: {
        fontSize: 11,
        color: "#6B7D73",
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
        color: "#1D3329",
    },

    sectionDescription: {
        fontSize: 12,
        color: "#6B7D73",
        marginTop: 5,
        lineHeight: 18,
    },

    addButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        backgroundColor: "#2B5443",
        paddingHorizontal: 12,
        height: 42,
        borderRadius: 12,
    },

    addButtonText: {
        fontSize: 12,
        fontWeight: "700",
        color: '#FBE3B8',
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
        borderColor: "#DCE2DD",
        backgroundColor: "#FFFFFF",
    },

    filterButtonActive: {
        backgroundColor: "#2B5443",
        borderColor: "#2B5443",
    },

    filterText: {
        fontSize: 12,
        color: "#6B7D73",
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
        borderColor: "#DCE2DD",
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
        backgroundColor: "#EEF4F0",
        alignItems: "center",
        justifyContent: "center",
    },

    dayBadgeInactive: {
        backgroundColor: "#EFF0EE",
    },

    dayBadgeText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#2B5443",
    },

    dayBadgeTextInactive: {
        color: "#93A399",
    },

    dayInfo: {
        flex: 1,
        gap: 7,
    },

    dayName: {
        fontSize: 15,
        fontWeight: "700",
        color: "#1D3329",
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
        backgroundColor: "#E3EEE6",
    },

    statusInactive: {
        backgroundColor: "#EFF0EE",
    },

    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },

    statusDotActive: {
        backgroundColor: "#2F6B50",
    },

    statusDotInactive: {
        backgroundColor: "#93A399",
    },

    statusText: {
        fontSize: 10,
        fontWeight: "700",
    },

    statusTextActive: {
        color: "#2B5443",
    },

    statusTextInactive: {
        color: "#6B7D73",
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
        backgroundColor: "#E8ECE8",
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
        backgroundColor: "#EEF4F0",
        alignItems: "center",
        justifyContent: "center",
    },

    timeInfo: {
        flex: 1,
        gap: 4,
    },

    timeLabel: {
        fontSize: 11,
        color: "#6B7D73",
    },

    timeValue: {
        fontSize: 17,
        fontWeight: "800",
        color: "#1D3329",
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
        color: "#6B7D73",
        fontWeight: "500",
    },

    // Ações
    cardActions: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        borderTopWidth: 1,
        borderTopColor: "#E8ECE8",
        paddingTop: 14,
    },

    editButton: {
        flex: 1,
        height: 42,
        borderRadius: 11,
        borderWidth: 1,
        borderColor: "#BFDCCB",
        backgroundColor: "#F6F7F5",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
    },

    editButtonText: {
        color: "#2B5443",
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
        backgroundColor: "#FCE8E8",
    },

    activateButton: {
        backgroundColor: "#E3EEE6",
    },

    statusActionText: {
        fontSize: 13,
        fontWeight: "700",
    },

    deactivateText: {
        color: "#B54A4A",
    },

    activateText: {
        color: "#2B5443",
    },

    // Estado vazio
    emptyState: {
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
        borderWidth: 1,
        borderColor: "#DCE2DD",
        borderStyle: "dashed",
        alignItems: "center",
        padding: 28,
        marginBottom: 16,
    },

    emptyTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "#2F4439",
        marginTop: 13,
        textAlign: "center",
    },

    emptyDescription: {
        fontSize: 12,
        color: "#93A399",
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
        borderColor: "#DCE2DD",
        borderRadius: 16,
        padding: 15,
        marginTop: 7,
        gap: 12,
    },

    blockIcon: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: "#EEF4F0",
        alignItems: "center",
        justifyContent: "center",
    },

    blockInfo: {
        flex: 1,
    },

    blockTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "#1D3329",
    },

    blockDescription: {
        fontSize: 11,
        color: "#6B7D73",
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
        color: "#6B7D73",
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
        backgroundColor: "rgba(20, 40, 32, 0.48)",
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
        backgroundColor: "#DCE2DD",
        marginBottom: 18,
    },

    confirmIcon: {
        width: 54,
        height: 54,
        borderRadius: 18,
        backgroundColor: "#FCE8E8",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 15,
    },

    confirmTitle: {
        fontSize: 17,
        fontWeight: "800",
        color: "#1D3329",
        textAlign: "center",
        marginBottom: 9,
    },

    confirmDescription: {
        fontSize: 13,
        lineHeight: 20,
        color: "#6B7D73",
        textAlign: "center",
        marginBottom: 22,
        paddingHorizontal: 4,
    },

    confirmHighlight: {
        fontWeight: "700",
        color: "#2F4439",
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
        borderColor: "#DCE2DD",
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    confirmCancelText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#4F6158",
    },

    confirmDeleteButton: {
        flex: 1,
        height: 47,
        borderRadius: 13,
        backgroundColor: "#B54A4A",
        alignItems: "center",
        justifyContent: "center",
    },

    confirmDeleteText: {
        fontSize: 13,
        fontWeight: "800",
        color: '#FBE3B8',
    },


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

    errorContent: {
        flex: 1,
        gap: 6,
    },

    errorText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 18,
        color: "#B54A4A",
    },

    errorTextBlock: {
        fontSize: 12,
        lineHeight: 18,
        color: "#B54A4A",
    },

    retryText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#B54A4A",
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
        color: "#6B7D73",
    },

    processing: {
        opacity: 0.6,
    },

    confirmActivateButton: {
        backgroundColor: "#2F6B50",
    },


    // Abas (Disponibilidades / Bloqueios)
    tabs: {
        flexDirection: "row",
        gap: 4,
        padding: 4,
        borderRadius: 15,
        backgroundColor: "#EFF0EE",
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
        borderColor: "#DCE2DD",
    },

    tabText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#6B7D73",
    },

    tabTextActive: {
        fontWeight: "800",
        color: "#2B5443",
    },

    // Data do bloqueio (dentro do dayBadge)
    blockDayNumber: {
        fontSize: 17,
        fontWeight: "800",
        color: "#2B5443",
        lineHeight: 20,
    },

    blockMonthText: {
        fontSize: 9,
        fontWeight: "800",
        color: "#2B5443",
        letterSpacing: 0.4,
    },

});

export default styles;