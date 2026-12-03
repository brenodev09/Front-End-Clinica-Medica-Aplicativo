
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#EFF0EE"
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
        borderColor: "#DCE2DD",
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
        color: "#1D3329"
    },

    subtitulo: {
        fontSize: 13,
        color: "#6B7D73",
        marginTop: 4
    },

    // SEÇÕES
    secao: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        borderWidth: 1,
        borderColor: "#E8ECE8",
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
        color: "#1D3329",
        marginLeft: 9
    },

    label: {
        fontSize: 13,
        fontWeight: "600",
        color: "#4F6158",
        marginBottom: 8
    },

    input: {
        height: 50,
        borderWidth: 1,
        borderColor: "#DCE2DD",
        borderRadius: 11,
        paddingHorizontal: 13,
        fontSize: 14,
        color: "#1D3329",
        backgroundColor: "#FFFFFF"
    },

    textoSugestoes: {
        fontSize: 12,
        color: "#6B7D73",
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
        borderColor: "#DCE2DD",
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: "#FFFFFF"
    },

    sugestaoSelecionada: {
        backgroundColor: "#EEF4F0",
        borderColor: "#2B5443"
    },

    textoSugestao: {
        fontSize: 12,
        color: "#6B7D73",
        fontWeight: "500"
    },

    textoSugestaoSelecionada: {
        color: "#2B5443",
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
        borderColor: "#DCE2DD",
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
        color: "#1D3329"
    },

    // DIA INTEIRO
    linhaDiaInteiro: {
        marginTop: 22,
        paddingTop: 17,
        borderTopWidth: 1,
        borderTopColor: "#EFF0EE",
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
        color: "#1D3329"
    },

    descricaoDiaInteiro: {
        fontSize: 12,
        color: "#6B7D73",
        marginTop: 4
    },

    // RESUMO
    resumo: {
        backgroundColor: "#EEF4F0",
        borderRadius: 17,
        padding: 17,
        borderWidth: 1,
        borderColor: "#E3EEE6",
        marginBottom: 22
    },

    itemResumo: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        paddingVertical: 9,
        borderBottomWidth: 1,
        borderBottomColor: "#E3EEE6",
        gap: 12
    },

    labelResumo: {
        fontSize: 13,
        color: "#6B7D73"
    },

    valorResumo: {
        flex: 1,
        fontSize: 13,
        color: "#1D3329",
        fontWeight: "700",
        textAlign: "right"
    },

    // AÇÕES
    acoes: {
        gap: 11
    },

    botaoCadastrar: {
        height: 54,
        backgroundColor: "#2B5443",
        borderRadius: 13,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 9
    },

    textoBotaoCadastrar: {
        fontSize: 15,
        fontWeight: "700",
        color: '#FBE3B8'
    },

    botaoCancelar: {
        height: 51,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#DCE2DD",
        borderRadius: 13,
        alignItems: "center",
        justifyContent: "center"
    },

    textoBotaoCancelar: {
        fontSize: 14,
        fontWeight: "700",
        color: "#4F6158"
    }

});

export default styles;
