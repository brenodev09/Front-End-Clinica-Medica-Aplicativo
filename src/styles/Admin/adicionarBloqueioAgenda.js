
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F8FAFC"
    },

    conteudo: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 35
    },

    // CABEÇALHO
    cabecalho: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 28
    },

    botaoVoltar: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E2E8F0",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 13
    },

    cabecalhoTexto: {
        flex: 1
    },

    titulo: {
        fontSize: 22,
        fontWeight: "800",
        color: "#0F172A"
    },

    subtitulo: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 4
    },

    // SEÇÕES
    secao: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        borderWidth: 1,
        borderColor: "#E8EEF5",
        padding: 17,
        marginBottom: 16
    },

    tituloSecao: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 19
    },

    textoTituloSecao: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1E293B",
        marginLeft: 9
    },

    label: {
        fontSize: 13,
        fontWeight: "600",
        color: "#475569",
        marginBottom: 8
    },

    input: {
        height: 50,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        borderRadius: 11,
        paddingHorizontal: 13,
        fontSize: 14,
        color: "#1E293B",
        backgroundColor: "#FFFFFF"
    },

    textoSugestoes: {
        fontSize: 12,
        color: "#64748B",
        marginTop: 17,
        marginBottom: 10
    },

    listaSugestoes: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8
    },

    sugestao: {
        borderWidth: 1,
        borderColor: "#E2E8F0",
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: "#FFFFFF"
    },

    sugestaoSelecionada: {
        backgroundColor: "#EFF6FF",
        borderColor: "#2563EB"
    },

    textoSugestao: {
        fontSize: 12,
        color: "#64748B",
        fontWeight: "500"
    },

    textoSugestaoSelecionada: {
        color: "#2563EB",
        fontWeight: "700"
    },

    // DATAS E HORÁRIOS
    linhaCampos: {
        flexDirection: "row",
        gap: 10
    },

    campoData: {
        flex: 1,
        minWidth: 0
    },

    seletor: {
        minHeight: 51,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        borderRadius: 11,
        paddingHorizontal: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },

    valorSeletor: {
        flex: 1,
        fontSize: 13,
        fontWeight: "600",
        color: "#1E293B"
    },

    // DIA INTEIRO
    linhaDiaInteiro: {
        marginTop: 22,
        paddingTop: 17,
        borderTopWidth: 1,
        borderTopColor: "#F1F5F9",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },

    diaInteiroTexto: {
        flex: 1,
        paddingRight: 12
    },

    textoDiaInteiro: {
        fontSize: 14,
        fontWeight: "700",
        color: "#1E293B"
    },

    descricaoDiaInteiro: {
        fontSize: 12,
        color: "#64748B",
        marginTop: 4
    },

    // RESUMO
    resumo: {
        backgroundColor: "#EFF6FF",
        borderRadius: 17,
        padding: 17,
        borderWidth: 1,
        borderColor: "#DBEAFE",
        marginBottom: 22
    },

    itemResumo: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        paddingVertical: 9,
        borderBottomWidth: 1,
        borderBottomColor: "#DBEAFE",
        gap: 12
    },

    labelResumo: {
        fontSize: 13,
        color: "#64748B"
    },

    valorResumo: {
        flex: 1,
        fontSize: 13,
        color: "#1E293B",
        fontWeight: "700",
        textAlign: "right"
    },

    // AÇÕES
    acoes: {
        gap: 11
    },

    botaoCadastrar: {
        height: 54,
        backgroundColor: "#2563EB",
        borderRadius: 13,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 9
    },

    textoBotaoCadastrar: {
        fontSize: 15,
        fontWeight: "700",
        color: "#FFFFFF"
    },

    botaoCancelar: {
        height: 51,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E2E8F0",
        borderRadius: 13,
        alignItems: "center",
        justifyContent: "center"
    },

    textoBotaoCancelar: {
        fontSize: 14,
        fontWeight: "700",
        color: "#475569"
    }

});

export default styles;
