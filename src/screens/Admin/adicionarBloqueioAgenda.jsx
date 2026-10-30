
import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    ScrollView,
    TouchableOpacity,
    Pressable,
    Alert,
    Switch
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

import {
    ArrowLeft,
    CalendarDays,
    Clock,
    CalendarCheck,
    Plus,
    BriefcaseMedical
} from "lucide-react-native";

import styles from "../../styles/Admin/adicionarBloqueioAgenda";

const MOTIVOS = [
    "Férias",
    "Compromisso pessoal",
    "Reunião",
    "Curso",
    "Ausência médica"
];

export default function AdicionarBloqueio({ navigation }) {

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

    // Seleção de data e horário
    const abrirSeletor = (tipo) => {
        setSeletorAberto(tipo);
    };

    const fecharSeletor = () => {
        setSeletorAberto(null);
    };

    const alterarData = (tipo, novaData) => {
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
    };

    // Validação e cadastro demonstrativo
    const cadastrarBloqueio = () => {
        if (!motivo.trim()) {
            Alert.alert(
                "Campo obrigatório",
                "Informe o motivo do bloqueio."
            );
            return;
        }

        if (dataInicio < new Date(
            hoje.getFullYear(),
            hoje.getMonth(),
            hoje.getDate()
        )) {
            Alert.alert(
                "Data inválida",
                "Não é possível cadastrar um bloqueio em uma data passada."
            );
            return;
        }

        if (inicioBloqueio >= fimBloqueio) {
            Alert.alert(
                "Período inválido",
                "A data e o horário finais devem ser posteriores aos iniciais."
            );
            return;
        }

        Alert.alert(
            "Confirmar bloqueio",
            `Deseja cadastrar este bloqueio?\n\nMotivo: ${motivo}\nInício: ${formatarData(dataInicio)} às ${formatarHora(inicioBloqueio)}\nTérmino: ${formatarData(dataFim)} às ${formatarHora(fimBloqueio)}`,
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Cadastrar",
                    onPress: () => {
                        Alert.alert(
                            "Sucesso!",
                            "Bloqueio cadastrado com sucesso.",
                            [
                                {
                                    text: "OK",
                                    onPress: () => navigation?.goBack?.()
                                }
                            ]
                        );
                    }
                }
            ]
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
                        onChangeText={setMotivo}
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
                                onPress={() => setMotivo(item)}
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

                            <TouchableOpacity
                                style={styles.seletor}
                                onPress={() => abrirSeletor("dataInicio")}
                            >
                                <CalendarDays size={18} color="#2563EB" />
                                <Text style={styles.valorSeletor}>
                                    {formatarData(dataInicio)}
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.campoData}>
                            <Text style={styles.label}>
                                Data final
                            </Text>

                            <TouchableOpacity
                                style={styles.seletor}
                                onPress={() => abrirSeletor("dataFim")}
                            >
                                <CalendarDays size={18} color="#2563EB" />
                                <Text style={styles.valorSeletor}>
                                    {formatarData(dataFim)}
                                </Text>
                            </TouchableOpacity>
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

                                <TouchableOpacity
                                    style={styles.seletor}
                                    onPress={() => abrirSeletor("horaInicio")}
                                >
                                    <Clock size={18} color="#2563EB" />
                                    <Text style={styles.valorSeletor}>
                                        {formatarHora(horaInicio)}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.campoData}>
                                <Text style={styles.label}>
                                    Horário final
                                </Text>

                                <TouchableOpacity
                                    style={styles.seletor}
                                    onPress={() => abrirSeletor("horaFim")}
                                >
                                    <Clock size={18} color="#2563EB" />
                                    <Text style={styles.valorSeletor}>
                                        {formatarHora(horaFim)}
                                    </Text>
                                </TouchableOpacity>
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

                {/* BOTÕES */}
                <View style={styles.acoes}>

                    <TouchableOpacity
                        style={styles.botaoCadastrar}
                        onPress={cadastrarBloqueio}
                    >
                        <Plus size={20} color="#FFFFFF" />
                        <Text style={styles.textoBotaoCadastrar}>
                            Cadastrar bloqueio
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.botaoCancelar}
                        onPress={() => navigation?.goBack?.()}
                    >
                        <Text style={styles.textoBotaoCancelar}>
                            Cancelar
                        </Text>
                    </TouchableOpacity>

                </View>

            </ScrollView>

            {/* SELETORES NATIVOS */}
            {seletorAberto && (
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
