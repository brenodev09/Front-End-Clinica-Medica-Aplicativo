import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    ScrollView,
    TouchableOpacity,
    Pressable,
    Switch,
    ActivityIndicator,
    Platform,
    StyleSheet
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

import {
    ArrowLeft,
    CalendarDays,
    Clock,
    CalendarCheck,
    Plus,
    BriefcaseMedical,
    CircleAlert
} from "lucide-react-native";

import { api } from "../../services/api";
import styles from "../../styles/Admin/adicionarBloqueioAgenda";

const MOTIVOS = [
    "Férias",
    "Compromisso pessoal",
    "Reunião",
    "Curso",
    "Ausência médica"
];

// Caminho em que o router de bloqueios está montado no server.js do backend
const ROTA_BLOQUEIOS = "/bloqueiosAgendaMedico";

const doisDigitos = (valor) => String(valor).padStart(2, "0");

// O backend exige "YYYY-MM-DD HH:mm:ss" no horário local (sem conversão para UTC)
const formatarParaApi = (data, segundos = "00") =>
    `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(
        data.getDate()
    )} ${doisDigitos(data.getHours())}:${doisDigitos(
        data.getMinutes()
    )}:${segundos}`;

// A API responde com { erro } em algumas rotas e { mensagem } em outras
const obterMensagemErro = (erro, padrao) => {
    const dados = erro?.response?.data;

    if (dados?.erro || dados?.mensagem) {
        return dados.erro ?? dados.mensagem;
    }

    if (erro?.response?.status === 404) {
        return "Rota não encontrada no servidor. Verifique o caminho de bloqueios.";
    }

    if (erro?.response) {
        return `O servidor respondeu com erro ${erro.response.status}.`;
    }

    if (erro?.message === "Network Error") {
        return "Não foi possível conectar ao servidor. Verifique sua conexão.";
    }

    return padrao;
};

// Valores dos inputs nativos do navegador ("YYYY-MM-DD" e "HH:mm")
const paraValorData = (data) =>
    `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(
        data.getDate()
    )}`;

const paraValorHora = (data) =>
    `${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`;

const estiloInputWeb = {
    flex: 1,
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 600,
    color: "#1E293B",
    cursor: "pointer",
};

// Aviso de erro exibido acima do botão de cadastrar
const estilosErro = StyleSheet.create({
    caixa: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 8,
        backgroundColor: "#FEF2F2",
        borderWidth: 1,
        borderColor: "#FECACA",
        borderRadius: 12,
        padding: 12,
        marginBottom: 14
    },

    texto: {
        flex: 1,
        fontSize: 13,
        lineHeight: 19,
        fontWeight: "600",
        color: "#DC2626"
    }
});


/*
 * Parâmetros esperados na navegação (enviados pela tela Gerenciar agenda):
 * navigation.navigate("CadastrarBloqueio", { medicoId, nome, especialidade, crm, uf })
 */
export default function AdicionarBloqueio({ navigation, route }) {

    const medicoId = Number(
        route?.params?.medicoId ?? route?.params?.id
    );
    const medicoIdentificado = Number.isInteger(medicoId) && medicoId > 0;

    const hoje = new Date();

    const horarioInicial = new Date();
    horarioInicial.setHours(8, 0, 0, 0);

    const horarioFinal = new Date();
    horarioFinal.setHours(17, 0, 0, 0);

    const [motivo, setMotivo] = useState("");
    const [dataInicio, setDataInicio] = useState(hoje);
    const [dataFim, setDataFim] = useState(hoje);
    const [horaInicio, setHoraInicio] = useState(horarioInicial);
    const [horaFim, setHoraFim] = useState(horarioFinal);

    const [diaInteiro, setDiaInteiro] = useState(false);
    const [seletorAberto, setSeletorAberto] = useState(null);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState(null);

    // Formatação de datas e horários
    const formatarData = (data) => {
        return data.toLocaleDateString("pt-BR");
    };

    const formatarHora = (data) => {
        return data.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    // Combina a data selecionada com o horário selecionado
    const combinarDataHora = (data, hora) => {
        const resultado = new Date(data);

        resultado.setHours(
            hora.getHours(),
            hora.getMinutes(),
            0,
            0
        );

        return resultado;
    };

    // Datas completas do bloqueio
    const inicioBloqueio = combinarDataHora(
        dataInicio,
        diaInteiro ? new Date(0, 0, 0, 0, 0) : horaInicio
    );

    const fimBloqueio = combinarDataHora(
        dataFim,
        diaInteiro ? new Date(0, 0, 0, 23, 59) : horaFim
    );

    // Duração do bloqueio
    const duracaoMinutos = Math.max(
        0,
        Math.floor((fimBloqueio - inicioBloqueio) / 60000)
    );

    const duracaoHoras = Math.floor(duracaoMinutos / 60);
    const duracaoRestante = duracaoMinutos % 60;

    const alterarMotivo = (valor) => {
        setMotivo(valor);
        setErro(null);
    };

    // Seleção de data e horário
    const abrirSeletor = (tipo) => {
        setSeletorAberto(tipo);
    };

    const fecharSeletor = () => {
        setSeletorAberto(null);
    };

    const alterarData = (tipo, novaData) => {
        setErro(null);

        if (tipo === "dataInicio") {
            setDataInicio(novaData);

            if (novaData > dataFim) {
                setDataFim(novaData);
            }
        } else {
            setDataFim(novaData);
        }

        fecharSeletor();
    };

    const alterarHorario = (tipo, novoHorario) => {
        setErro(null);

        if (tipo === "horaInicio") {
            setHoraInicio(novoHorario);
        } else {
            setHoraFim(novoHorario);
        }

        fecharSeletor();
    };

    // Alternância de dia inteiro
    const alterarDiaInteiro = (valor) => {
        setDiaInteiro(valor);
        setErro(null);
    };

    // Envia o bloqueio para a API (POST /bloqueiosAgendaMedico)
    const enviarBloqueio = async () => {
        if (salvando) return;

        setSalvando(true);

        try {
            await api.post(ROTA_BLOQUEIOS, {
                id_medico: medicoId,
                data_hora_inicio: formatarParaApi(inicioBloqueio),
                data_hora_fim: formatarParaApi(
                    fimBloqueio,
                    diaInteiro ? "59" : "00"
                ),
                motivo: motivo.trim()
            });

            navigation?.goBack?.();
        } catch (e) {
            console.error(
                "Erro ao cadastrar bloqueio:",
                e.response?.status,
                e.response?.data ?? e.message
            );

            setErro(
                obterMensagemErro(
                    e,
                    "Ocorreu um erro ao cadastrar o bloqueio."
                )
            );
        } finally {
            setSalvando(false);
        }
    };

    // Valida os campos e cadastra o bloqueio
    const cadastrarBloqueio = () => {
        setErro(null);

        if (!medicoIdentificado) {
            setErro("Volte à tela de agenda e selecione um médico.");
            return;
        }

        if (!motivo.trim()) {
            setErro("Informe o motivo do bloqueio.");
            return;
        }

        if (dataInicio < new Date(
            hoje.getFullYear(),
            hoje.getMonth(),
            hoje.getDate()
        )) {
            setErro("Não é possível cadastrar um bloqueio em uma data passada.");
            return;
        }

        if (inicioBloqueio >= fimBloqueio) {
            setErro("A data e o horário finais devem ser posteriores aos iniciais.");
            return;
        }

        enviarBloqueio();
    };

    // Campo de data/hora: seletor nativo no celular e input do navegador na web
    const renderSeletor = (campo) => {
        const configuracao = {
            dataInicio: {
                Icone: CalendarDays,
                texto: formatarData(dataInicio),
                tipo: "date",
                valor: paraValorData(dataInicio),
                minimo: paraValorData(hoje)
            },
            dataFim: {
                Icone: CalendarDays,
                texto: formatarData(dataFim),
                tipo: "date",
                valor: paraValorData(dataFim),
                minimo: paraValorData(dataInicio)
            },
            horaInicio: {
                Icone: Clock,
                texto: formatarHora(horaInicio),
                tipo: "time",
                valor: paraValorHora(horaInicio)
            },
            horaFim: {
                Icone: Clock,
                texto: formatarHora(horaFim),
                tipo: "time",
                valor: paraValorHora(horaFim)
            }
        }[campo];

        const { Icone } = configuracao;

        if (Platform.OS === "web") {
            const aoAlterarWeb = (evento) => {
                const valor = evento.target.value;

                if (!valor) return;

                if (configuracao.tipo === "date") {
                    const [ano, mes, dia] = valor.split("-").map(Number);
                    alterarData(campo, new Date(ano, mes - 1, dia));
                } else {
                    const [horas, minutos] = valor.split(":").map(Number);
                    const novoHorario = new Date();
                    novoHorario.setHours(horas, minutos, 0, 0);
                    alterarHorario(campo, novoHorario);
                }
            };

            return (
                <View style={styles.seletor}>
                    <Icone size={18} color="#2563EB" />

                    <input
                        type={configuracao.tipo}
                        value={configuracao.valor}
                        min={configuracao.minimo}
                        onChange={aoAlterarWeb}
                        style={estiloInputWeb}
                    />
                </View>
            );
        }

        return (
            <TouchableOpacity
                style={styles.seletor}
                onPress={() => abrirSeletor(campo)}
            >
                <Icone size={18} color="#2563EB" />
                <Text style={styles.valorSeletor}>
                    {configuracao.texto}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.conteudo}
            >

                {/* CABEÇALHO */}
                <View style={styles.cabecalho}>

                    <TouchableOpacity
                        style={styles.botaoVoltar}
                        onPress={() => navigation?.goBack?.()}
                    >
                        <ArrowLeft size={22} color="#1E293B" />
                    </TouchableOpacity>

                    <View style={styles.cabecalhoTexto}>
                        <Text style={styles.titulo}>
                            Adicionar bloqueio
                        </Text>

                        <Text style={styles.subtitulo}>
                            Defina um período sem atendimento
                        </Text>
                    </View>

                </View>

                {/* IDENTIFICAÇÃO */}
                <View style={styles.secao}>

                    <View style={styles.tituloSecao}>
                        <BriefcaseMedical size={19} color="#2563EB" />
                        <Text style={styles.textoTituloSecao}>
                            Informações do bloqueio
                        </Text>
                    </View>

                    <Text style={styles.label}>
                        Motivo do bloqueio
                    </Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Ex.: Férias, reunião, compromisso..."
                        placeholderTextColor="#94A3B8"
                        value={motivo}
                        onChangeText={alterarMotivo}
                        maxLength={255}
                    />

                    <Text style={styles.textoSugestoes}>
                        Sugestões rápidas
                    </Text>

                    <View style={styles.listaSugestoes}>
                        {MOTIVOS.map((item) => (
                            <TouchableOpacity
                                key={item}
                                style={[
                                    styles.sugestao,
                                    motivo === item && styles.sugestaoSelecionada
                                ]}
                                onPress={() => alterarMotivo(item)}
                            >
                                <Text
                                    style={[
                                        styles.textoSugestao,
                                        motivo === item && styles.textoSugestaoSelecionada
                                    ]}
                                >
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                </View>

                {/* PERÍODO */}
                <View style={styles.secao}>

                    <View style={styles.tituloSecao}>
                        <CalendarDays size={19} color="#2563EB" />
                        <Text style={styles.textoTituloSecao}>
                            Período do bloqueio
                        </Text>
                    </View>

                    <View style={styles.linhaCampos}>

                        <View style={styles.campoData}>
                            <Text style={styles.label}>
                                Data inicial
                            </Text>

                            {renderSeletor("dataInicio")}
                        </View>

                        <View style={styles.campoData}>
                            <Text style={styles.label}>
                                Data final
                            </Text>

                            {renderSeletor("dataFim")}
                        </View>

                    </View>

                    {/* DIA INTEIRO */}
                    <View style={styles.linhaDiaInteiro}>

                        <View style={styles.diaInteiroTexto}>
                            <Text style={styles.textoDiaInteiro}>
                                Bloquear dia inteiro
                            </Text>

                            <Text style={styles.descricaoDiaInteiro}>
                                Impedir atendimentos durante todo o dia.
                            </Text>
                        </View>

                        <Switch
                            value={diaInteiro}
                            onValueChange={alterarDiaInteiro}
                            trackColor={{
                                false: "#CBD5E1",
                                true: "#93C5FD"
                            }}
                            thumbColor={
                                diaInteiro ? "#2563EB" : "#F8FAFC"
                            }
                        />

                    </View>

                </View>

                {/* HORÁRIOS */}
                {!diaInteiro && (
                    <View style={styles.secao}>

                        <View style={styles.tituloSecao}>
                            <Clock size={19} color="#2563EB" />
                            <Text style={styles.textoTituloSecao}>
                                Horário do bloqueio
                            </Text>
                        </View>

                        <View style={styles.linhaCampos}>

                            <View style={styles.campoData}>
                                <Text style={styles.label}>
                                    Horário inicial
                                </Text>

                                {renderSeletor("horaInicio")}
                            </View>

                            <View style={styles.campoData}>
                                <Text style={styles.label}>
                                    Horário final
                                </Text>

                                {renderSeletor("horaFim")}
                            </View>

                        </View>

                    </View>
                )}

                {/* RESUMO */}
                <View style={styles.resumo}>

                    <View style={styles.tituloSecao}>
                        <CalendarCheck size={19} color="#2563EB" />
                        <Text style={styles.textoTituloSecao}>
                            Resumo do bloqueio
                        </Text>
                    </View>

                    <View style={styles.itemResumo}>
                        <Text style={styles.labelResumo}>Motivo</Text>
                        <Text style={styles.valorResumo}>
                            {motivo.trim() || "Não informado"}
                        </Text>
                    </View>

                    <View style={styles.itemResumo}>
                        <Text style={styles.labelResumo}>Período</Text>
                        <Text style={styles.valorResumo}>
                            {formatarData(dataInicio)} até {formatarData(dataFim)}
                        </Text>
                    </View>

                    <View style={styles.itemResumo}>
                        <Text style={styles.labelResumo}>Horário</Text>
                        <Text style={styles.valorResumo}>
                            {diaInteiro
                                ? "Dia inteiro"
                                : `${formatarHora(horaInicio)} às ${formatarHora(horaFim)}`
                            }
                        </Text>
                    </View>

                    <View style={styles.itemResumo}>
                        <Text style={styles.labelResumo}>Duração</Text>
                        <Text style={styles.valorResumo}>
                            {duracaoHoras}h {duracaoRestante}min
                        </Text>
                    </View>

                </View>

                {/* ERRO */}
                {erro && (
                    <View style={estilosErro.caixa}>
                        <CircleAlert size={18} color="#DC2626" />

                        <Text style={estilosErro.texto}>
                            {erro}
                        </Text>
                    </View>
                )}

                {/* BOTÕES */}
                <View style={styles.acoes}>

                    <TouchableOpacity
                        style={[
                            styles.botaoCadastrar,
                            salvando && { opacity: 0.6 }
                        ]}
                        onPress={cadastrarBloqueio}
                        disabled={salvando}
                    >
                        {salvando ? (
                            <ActivityIndicator size="small" color="#FFFFFF" />
                        ) : (
                            <Plus size={20} color="#FFFFFF" />
                        )}
                        <Text style={styles.textoBotaoCadastrar}>
                            {salvando ? "Cadastrando..." : "Cadastrar bloqueio"}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.botaoCancelar}
                        onPress={() => navigation?.goBack?.()}
                        disabled={salvando}
                    >
                        <Text style={styles.textoBotaoCancelar}>
                            Cancelar
                        </Text>
                    </TouchableOpacity>

                </View>

            </ScrollView>

            {/* SELETORES NATIVOS */}
            {Platform.OS !== "web" && seletorAberto && (
                <DateTimePicker
                    value={
                        seletorAberto === "dataInicio" ? dataInicio :
                        seletorAberto === "dataFim" ? dataFim :
                        seletorAberto === "horaInicio" ? horaInicio :
                        horaFim
                    }
                    mode={
                        seletorAberto.includes("data") ? "date" : "time"
                    }
                    display="default"
                    minimumDate={
                        seletorAberto === "dataFim" ? dataInicio :
                        seletorAberto === "dataInicio" ? hoje :
                        undefined
                    }
                    onChange={(event, valor) => {
                        if (event.type === "dismissed") {
                            fecharSeletor();
                            return;
                        }

                        if (!valor) return;

                        if (seletorAberto.includes("data")) {
                            alterarData(seletorAberto, valor);
                        } else {
                            alterarHorario(seletorAberto, valor);
                        }
                    }}
                />
            )}

        </View>
    );
}