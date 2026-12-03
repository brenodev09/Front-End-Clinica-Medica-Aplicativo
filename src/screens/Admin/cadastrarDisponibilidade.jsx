import AvatarAgendaMedico from "../../components/AvatarAgendaMedico";
import { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    TextInput,
    StatusBar,
    ActivityIndicator,
} from "react-native";

import {
    ArrowLeft,
    CalendarDays,
    Clock3,
    Stethoscope,
    Timer,
    Check,
    Info,
    Save,
} from "lucide-react-native";

import { api } from "../../services/api";
import styles from "../../styles/Admin/cadastrarDisponibilidade";

/* ---------- Configurações ---------- */
// Caminho em que o router de disponibilidades está montado no index.js do backend.
// Se estiver diferente, ajuste somente aqui.
const ROTA_DISPONIBILIDADES = "/disponibilidadesMedicos";

// dia_semana no banco: 0 = domingo ... 6 = sábado
const diasSemana = [
    { label: "Seg", nome: "Segunda-feira", valor: 1 },
    { label: "Ter", nome: "Terça-feira", valor: 2 },
    { label: "Qua", nome: "Quarta-feira", valor: 3 },
    { label: "Qui", nome: "Quinta-feira", valor: 4 },
    { label: "Sex", nome: "Sexta-feira", valor: 5 },
    { label: "Sáb", nome: "Sábado", valor: 6 },
    { label: "Dom", nome: "Domingo", valor: 0 },
];

const duracoesDisponiveis = [15, 20, 30, 40, 60];
const intervalosDisponiveis = [0, 5, 10, 15, 20];

/* ---------- Funções de apoio ---------- */
const converterMinutos = (horario) => {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(horario)) {
        return null;
    }

    const [horas, minutos] = horario.split(":").map(Number);

    return horas * 60 + minutos;
};

// Mantém só os dígitos e insere ":" automaticamente (0800 -> 08:00)
const mascararHorario = (texto) => {
    const numeros = String(texto).replace(/\D/g, "").slice(0, 4);

    if (numeros.length <= 2) {
        return numeros;
    }

    return `${numeros.slice(0, 2)}:${numeros.slice(2)}`;
};

// A API responde com { erro } em algumas rotas e { mensagem } em outras
const obterMensagemErro = (erro, padrao) => {
    const dados = erro?.response?.data;

    if (dados?.erro || dados?.mensagem) {
        return dados.erro ?? dados.mensagem;
    }

    // Resposta em HTML ("Cannot POST /...") = o caminho não existe no backend
    if (erro?.response?.status === 404) {
        return `Rota não encontrada no servidor (${String(erro.config?.method).toUpperCase()} ${erro.config?.url}). Confira ROTA_DISPONIBILIDADES.`;
    }

    if (erro?.response) {
        return `O servidor respondeu com erro ${erro.response.status}.`;
    }

    if (erro?.message === "Network Error") {
        return "Não foi possível conectar ao servidor. Verifique sua conexão.";
    }

    return padrao;
};

/*
 * Parâmetros esperados na navegação:
 * navigation.navigate("CadastrarDisponibilidade", { medicoId, nome, especialidade, crm, uf })
 */
export default function CadastrarDisponibilidade({ navigation, route }) {
    const parametros = route?.params ?? {};

    const medicoId = Number(parametros.medicoId ?? parametros.id);
    const medicoIdentificado = Number.isInteger(medicoId) && medicoId > 0;

    const nomeMedico = parametros.nome || "Médico não identificado";
    const especialidade = parametros.especialidade;
    const crm = parametros.crm
        ? parametros.uf
            ? `${parametros.crm} / ${parametros.uf}`
            : String(parametros.crm)
        : null;

    const [diasSelecionados, setDiasSelecionados] = useState([]);
    const [horaInicio, setHoraInicio] = useState("08:00");
    const [horaFim, setHoraFim] = useState("12:00");
    const [duracao, setDuracao] = useState(30);
    const [intervalo, setIntervalo] = useState(10);
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);

    const mensagemErro =
        erro ||
        (!medicoIdentificado
            ? "Médico não identificado. Volte à agenda e selecione um médico."
            : "");

    const bloqueado = enviando || !medicoIdentificado;

    const alternarDia = (valor) => {
        setErro("");
        setDiasSelecionados((atuais) =>
            atuais.includes(valor)
                ? atuais.filter((dia) => dia !== valor)
                : [...atuais, valor]
        );
    };

    const alterarHoraInicio = (texto) => {
        setErro("");
        setHoraInicio(mascararHorario(texto));
    };

    const alterarHoraFim = (texto) => {
        setErro("");
        setHoraFim(mascararHorario(texto));
    };

    const alterarDuracao = (minutos) => {
        setErro("");
        setDuracao(minutos);
    };

    const alterarIntervalo = (minutos) => {
        setErro("");
        setIntervalo(minutos);
    };

    const resumoDias = () => {
        if (diasSelecionados.length === 0) {
            return "Nenhum dia selecionado";
        }

        if (diasSelecionados.length === diasSemana.length) {
            return "Todos os dias da semana";
        }

        return diasSemana
            .filter((dia) => diasSelecionados.includes(dia.valor))
            .map((dia) => dia.label)
            .join(", ");
    };

    const voltar = () => {
        if (navigation?.canGoBack()) {
            navigation.goBack();
        }
    };

    const salvarDisponibilidade = async () => {
        if (enviando || !medicoIdentificado) return;

        const inicio = converterMinutos(horaInicio);
        const fim = converterMinutos(horaFim);

        if (diasSelecionados.length === 0) {
            setErro("Escolha pelo menos um dia da semana para o atendimento.");
            return;
        }

        if (inicio === null || fim === null) {
            setErro("Informe os horários no formato HH:MM, por exemplo, 08:00.");
            return;
        }

        if (inicio >= fim) {
            setErro("O horário final precisa ser posterior ao horário inicial.");
            return;
        }

        if (duracao > fim - inicio) {
            setErro("A duração da consulta é maior que o período de atendimento.");
            return;
        }

        setErro("");
        setEnviando(true);

        // A API cadastra um dia por vez: enviamos uma requisição por dia marcado
        const dias = diasSemana
            .map((dia) => dia.valor)
            .filter((valor) => diasSelecionados.includes(valor));

        try {
            const resultados = await Promise.allSettled(
                dias.map((dia) =>
                    api.post(ROTA_DISPONIBILIDADES, {
                        medico_id: medicoId,
                        dia_semana: dia,
                        hora_inicio: horaInicio,
                        hora_fim: horaFim,
                        duracao_consulta_minutos: duracao,
                        intervalo_minutos: intervalo,
                    })
                )
            );

            const falhas = [];

            resultados.forEach((resultado, indice) => {
                if (resultado.status === "rejected") {
                    console.error(
                        "Erro ao cadastrar disponibilidade:",
                        resultado.reason?.response?.status,
                        resultado.reason?.response?.data ?? resultado.reason?.message
                    );

                    const dia = diasSemana.find((item) => item.valor === dias[indice]);

                    falhas.push({
                        valor: dias[indice],
                        mensagem: `${dia?.nome}: ${obterMensagemErro(
                            resultado.reason,
                            "Não foi possível cadastrar."
                        )}`,
                    });
                }
            });

            // Tudo certo: a agenda recarrega ao voltar a receber foco
            if (falhas.length === 0) {
                voltar();
                return;
            }

            // Mantém marcados só os dias que falharam, para tentar de novo sem duplicar
            setDiasSelecionados(falhas.map((falha) => falha.valor));

            const cadastrados = dias.length - falhas.length;
            const detalhes = falhas.map((falha) => falha.mensagem).join("\n");

            setErro(
                cadastrados > 0
                    ? `${cadastrados} dia(s) cadastrado(s). Não foi possível cadastrar:\n${detalhes}`
                    : detalhes
            );
        } finally {
            setEnviando(false);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor="#EFF0EE"
                barStyle="dark-content"
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.scrollContent}
            >
                {/* Cabeçalho */}
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={voltar}
                        disabled={enviando}
                        activeOpacity={0.7}
                        accessibilityRole="button"
                        accessibilityLabel="Voltar"
                    >
                        <ArrowLeft size={22} color="#1D3329" />
                    </TouchableOpacity>

                    <View style={styles.headerText}>
                        <Text style={styles.title}>
                            Nova disponibilidade
                        </Text>

                        <Text style={styles.subtitle}>
                            Configure os horários de atendimento
                        </Text>
                    </View>
                </View>

                {/* Médico selecionado */}
                <View style={styles.doctorCard}>
                    <AvatarAgendaMedico foto={parametros.foto} style={styles.doctorAvatar} tamanhoIcone={25} />

                    <View style={styles.doctorInfo}>
                        <Text style={styles.fieldLabel}>
                            MÉDICO RESPONSÁVEL
                        </Text>

                        <Text style={styles.doctorName}>
                            {nomeMedico}
                        </Text>

                        {especialidade ? (
                            <View style={styles.specialtyRow}>
                                <Stethoscope size={14} color="#6B7D73" />

                                <Text style={styles.doctorSpecialty}>
                                    {especialidade}
                                </Text>
                            </View>
                        ) : null}

                        {crm ? (
                            <Text style={styles.crm}>
                                CRM: {crm}
                            </Text>
                        ) : null}
                    </View>
                </View>

                {/* Etapa 1: Dias */}
                <View style={styles.sectionHeading}>
                    <View style={styles.stepNumber}>
                        <Text style={styles.stepNumberText}>01</Text>
                    </View>

                    <View style={styles.sectionHeadingText}>
                        <Text style={styles.sectionTitle}>
                            Dias de atendimento
                        </Text>

                        <Text style={styles.sectionDescription}>
                            Selecione os dias em que o médico atenderá.
                        </Text>
                    </View>
                </View>

                <View style={styles.sectionCard}>
                    <View style={styles.daysGrid}>
                        {diasSemana.map((dia) => {
                            const selecionado =
                                diasSelecionados.includes(dia.valor);

                            return (
                                <TouchableOpacity
                                    key={dia.valor}
                                    style={[
                                        styles.dayButton,
                                        selecionado &&
                                            styles.dayButtonSelected,
                                    ]}
                                    onPress={() => alternarDia(dia.valor)}
                                    disabled={enviando}
                                    activeOpacity={0.7}
                                    accessibilityRole="checkbox"
                                    accessibilityState={{
                                        checked: selecionado,
                                    }}
                                    accessibilityLabel={dia.nome}
                                >
                                    {selecionado && (
                                        <View style={styles.dayCheck}>
                                            <Check
                                                size={11}
                                                color="#FFFFFF"
                                            />
                                        </View>
                                    )}

                                    <Text
                                        style={[
                                            styles.dayButtonText,
                                            selecionado &&
                                                styles.dayButtonTextSelected,
                                        ]}
                                    >
                                        {dia.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    <View style={styles.selectionHint}>
                        <Info size={15} color="#6B7D73" />

                        <Text style={styles.selectionHintText}>
                            Você pode selecionar mais de um dia. Cada dia
                            marcado gera uma disponibilidade própria.
                        </Text>
                    </View>
                </View>

                {/* Etapa 2: Horários */}
                <View style={styles.sectionHeading}>
                    <View style={styles.stepNumber}>
                        <Text style={styles.stepNumberText}>02</Text>
                    </View>

                    <View style={styles.sectionHeadingText}>
                        <Text style={styles.sectionTitle}>
                            Horário de atendimento
                        </Text>

                        <Text style={styles.sectionDescription}>
                            Defina o período em que o médico estará disponível.
                        </Text>
                    </View>
                </View>

                <View style={styles.sectionCard}>
                    <View style={styles.timeFields}>
                        <View style={styles.timeField}>
                            <Text style={styles.inputLabel}>
                                Início do atendimento
                            </Text>

                            <View style={styles.timeInputContainer}>
                                <Clock3 size={18} color="#2B5443" />

                                <TextInput
                                    style={styles.timeInput}
                                    value={horaInicio}
                                    onChangeText={alterarHoraInicio}
                                    placeholder="08:00"
                                    placeholderTextColor="#93A399"
                                    keyboardType="number-pad"
                                    maxLength={5}
                                    selectTextOnFocus
                                    editable={!enviando}
                                    accessibilityLabel="Horário inicial"
                                />
                            </View>
                        </View>

                        <View style={styles.timeField}>
                            <Text style={styles.inputLabel}>
                                Fim do atendimento
                            </Text>

                            <View style={styles.timeInputContainer}>
                                <Clock3 size={18} color="#2B5443" />

                                <TextInput
                                    style={styles.timeInput}
                                    value={horaFim}
                                    onChangeText={alterarHoraFim}
                                    placeholder="12:00"
                                    placeholderTextColor="#93A399"
                                    keyboardType="number-pad"
                                    maxLength={5}
                                    selectTextOnFocus
                                    editable={!enviando}
                                    accessibilityLabel="Horário final"
                                />
                            </View>
                        </View>
                    </View>

                    <Text style={styles.inputHelper}>
                        Utilize o formato de 24 horas, como 08:00 ou 17:30.
                    </Text>
                </View>

                {/* Etapa 3: Preferências */}
                <View style={styles.sectionHeading}>
                    <View style={styles.stepNumber}>
                        <Text style={styles.stepNumberText}>03</Text>
                    </View>

                    <View style={styles.sectionHeadingText}>
                        <Text style={styles.sectionTitle}>
                            Preferências das consultas
                        </Text>

                        <Text style={styles.sectionDescription}>
                            Configure a duração e o intervalo entre pacientes.
                        </Text>
                    </View>
                </View>

                <View style={styles.sectionCard}>
                    <View style={styles.optionHeader}>
                        <View style={styles.optionIcon}>
                            <Timer size={19} color="#2B5443" />
                        </View>

                        <View style={styles.optionHeaderText}>
                            <Text style={styles.optionTitle}>
                                Duração da consulta
                            </Text>

                            <Text style={styles.optionDescription}>
                                Tempo reservado para cada paciente
                            </Text>
                        </View>
                    </View>

                    <View style={styles.optionsGrid}>
                        {duracoesDisponiveis.map((minutos) => {
                            const selecionado = duracao === minutos;

                            return (
                                <TouchableOpacity
                                    key={minutos}
                                    style={[
                                        styles.optionButton,
                                        selecionado &&
                                            styles.optionButtonSelected,
                                    ]}
                                    onPress={() => alterarDuracao(minutos)}
                                    disabled={enviando}
                                    activeOpacity={0.7}
                                >
                                    <Text
                                        style={[
                                            styles.optionButtonText,
                                            selecionado &&
                                                styles.optionButtonTextSelected,
                                        ]}
                                    >
                                        {minutos} min
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    <View style={styles.innerDivider} />

                    <View style={styles.optionHeader}>
                        <View style={styles.optionIcon}>
                            <Clock3 size={19} color="#2B5443" />
                        </View>

                        <View style={styles.optionHeaderText}>
                            <Text style={styles.optionTitle}>
                                Intervalo entre consultas
                            </Text>

                            <Text style={styles.optionDescription}>
                                Tempo de pausa após cada atendimento
                            </Text>
                        </View>
                    </View>

                    <View style={styles.optionsGrid}>
                        {intervalosDisponiveis.map((minutos) => {
                            const selecionado = intervalo === minutos;

                            return (
                                <TouchableOpacity
                                    key={minutos}
                                    style={[
                                        styles.optionButton,
                                        selecionado &&
                                            styles.optionButtonSelected,
                                    ]}
                                    onPress={() => alterarIntervalo(minutos)}
                                    disabled={enviando}
                                    activeOpacity={0.7}
                                >
                                    <Text
                                        style={[
                                            styles.optionButtonText,
                                            selecionado &&
                                                styles.optionButtonTextSelected,
                                        ]}
                                    >
                                        {minutos === 0
                                            ? "Sem pausa"
                                            : `${minutos} min`}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                {/* Resumo */}
                <View style={styles.summaryCard}>
                    <View style={styles.summaryHeader}>
                        <View style={styles.summaryIcon}>
                            <CalendarDays
                                size={21}
                                color="#2B5443"
                            />
                        </View>

                        <View style={styles.summaryHeaderText}>
                            <Text style={styles.summaryTitle}>
                                Resumo da configuração
                            </Text>

                            <Text style={styles.summarySubtitle}>
                                Confira antes de continuar
                            </Text>
                        </View>
                    </View>

                    <View style={styles.summaryDivider} />

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>
                            Dias selecionados
                        </Text>

                        <Text style={styles.summaryValue}>
                            {resumoDias()}
                        </Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>
                            Período
                        </Text>

                        <Text style={styles.summaryValue}>
                            {horaInicio || "--:--"} às {horaFim || "--:--"}
                        </Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>
                            Duração
                        </Text>

                        <Text style={styles.summaryValue}>
                            {duracao} minutos
                        </Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>
                            Intervalo
                        </Text>

                        <Text style={styles.summaryValue}>
                            {intervalo === 0
                                ? "Sem intervalo"
                                : `${intervalo} minutos`}
                        </Text>
                    </View>
                </View>

                {/* Mensagem de erro */}
                {mensagemErro ? (
                    <View style={styles.errorBox} accessibilityRole="alert">
                        <Info size={16} color="#B54A4A" />

                        <Text style={styles.errorText}>
                            {mensagemErro}
                        </Text>
                    </View>
                ) : null}

                {/* Ações */}
                <TouchableOpacity
                    style={[
                        styles.saveButton,
                        bloqueado && styles.disabled,
                    ]}
                    onPress={salvarDisponibilidade}
                    disabled={bloqueado}
                    activeOpacity={0.8}
                >
                    {enviando ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Save size={19} color="#FFFFFF" />
                    )}

                    <Text style={styles.saveButtonText}>
                        {enviando ? "Salvando..." : "Salvar disponibilidade"}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={voltar}
                    disabled={enviando}
                    activeOpacity={0.7}
                >
                    <Text style={styles.cancelButtonText}>
                        Cancelar
                    </Text>
                </TouchableOpacity>

                <View style={styles.footerNote}>
                    <Info size={15} color="#6B7D73" />

                    <Text style={styles.footerNoteText}>
                        Um mesmo dia pode ter mais de um período, desde que
                        os horários não se sobreponham.
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}