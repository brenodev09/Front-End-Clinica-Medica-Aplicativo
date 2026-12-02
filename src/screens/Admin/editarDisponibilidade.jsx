import AvatarAgendaMedico from "../../components/AvatarAgendaMedico";
import { useEffect, useState } from "react";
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
    Pencil,
    Power,
} from "lucide-react-native";

import { api } from "../../services/api";
import styles from "../../styles/Admin/editarDisponibilidade";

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
const converterDiaParaNumero = (dia) => {
    if (dia === undefined || dia === null || dia === "") {
        return 1;
    }

    const numero = Number(dia);

    if (Number.isInteger(numero) && numero >= 0 && numero <= 6) {
        return numero;
    }

    const nomeNormalizado = String(dia).toLowerCase();

    const diaEncontrado = diasSemana.find(
        (item) =>
            item.nome.toLowerCase() === nomeNormalizado ||
            item.label.toLowerCase() === nomeNormalizado
    );

    return diaEncontrado?.valor ?? 1;
};

// O MySQL devolve TIME como "08:00:00"; a tela trabalha com "08:00"
const formatarHorario = (horario, padrao) => {
    if (!horario) {
        return padrao;
    }

    const correspondencia = String(horario).match(
        /^([01]\d|2[0-3]):([0-5]\d)/
    );

    return correspondencia
        ? `${correspondencia[1]}:${correspondencia[2]}`
        : padrao;
};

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

// O campo ativo chega como 1/0 (tinyint) do MySQL
const converterAtivo = (valor) =>
    valor === undefined || valor === null
        ? true
        : valor === 1 || valor === true || valor === "1";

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
 * navigation.navigate("EditarDisponibilidade", { disponibilidade, nome, especialidade, crm, uf })
 * - disponibilidade: item retornado por GET /disponibilidadesMedicos (precisa ter o id)
 * - nome, especialidade, crm, uf: opcionais; se a API devolver, ela tem prioridade
 */
export default function EditarDisponibilidade({ navigation, route }) {
    const parametros = route?.params ?? {};
    const disponibilidadeInicial = parametros.disponibilidade ?? {};
    const temDadosIniciais = Object.keys(disponibilidadeInicial).length > 0;

    const id = Number(disponibilidadeInicial.id ?? parametros.id);
    const idValido = Number.isInteger(id) && id > 0;
    const medicoIdParametro =
        parametros.medicoId ?? disponibilidadeInicial.medico_id;

    const [medico, setMedico] = useState({
        nome: parametros.nome,
        especialidade: parametros.especialidade,
        crm: parametros.crm,
        uf: parametros.uf,
    });

    const [diaSelecionado, setDiaSelecionado] = useState(1);
    const [horaInicio, setHoraInicio] = useState("08:00");
    const [horaFim, setHoraFim] = useState("12:00");
    const [duracao, setDuracao] = useState(30);
    const [intervalo, setIntervalo] = useState(10);
    const [ativo, setAtivo] = useState(true);

    const [carregado, setCarregado] = useState(false);
    const [carregandoDados, setCarregandoDados] = useState(true);
    const [enviando, setEnviando] = useState(false);
    const [confirmandoDesativar, setConfirmandoDesativar] = useState(false);
    const [erro, setErro] = useState("");

    const nomeMedico = medico.nome || "Médico não identificado";
    const crm = medico.crm
        ? medico.uf
            ? `${medico.crm} / ${medico.uf}`
            : String(medico.crm)
        : null;

    const diaAtual = diasSemana.find(
        (dia) => dia.valor === diaSelecionado
    );

    // Se o banco tiver um valor fora das opções padrão, ele continua aparecendo
    const opcoesDuracao = Array.from(
        new Set([...duracoesDisponiveis, duracao])
    ).sort((a, b) => a - b);

    const opcoesIntervalo = Array.from(
        new Set([...intervalosDisponiveis, intervalo])
    ).sort((a, b) => a - b);

    const voltar = () => {
        if (navigation?.canGoBack()) {
            navigation.goBack();
        }
    };

    const preencherFormulario = (dados) => {
        setDiaSelecionado(
            converterDiaParaNumero(dados.dia_semana ?? dados.dia)
        );
        setHoraInicio(
            formatarHorario(dados.hora_inicio ?? dados.inicio, "08:00")
        );
        setHoraFim(formatarHorario(dados.hora_fim ?? dados.fim, "12:00"));
        setDuracao(
            Number(dados.duracao_consulta_minutos ?? dados.duracao ?? 30)
        );
        setIntervalo(
            Number(dados.intervalo_minutos ?? dados.intervalo ?? 10)
        );
        setAtivo(converterAtivo(dados.ativo));

        setMedico((atual) => ({
            nome: dados.nome_medico ?? atual.nome,
            especialidade: dados.especialidade ?? atual.especialidade,
            crm: dados.crm ?? atual.crm,
            uf: dados.uf_crm ?? atual.uf,
        }));

        setCarregado(true);
    };

    // Busca o registro atualizado na API; se falhar, usa o que veio da tela anterior
    useEffect(() => {
        let montado = true;

        async function carregarDisponibilidade() {
            if (!idValido) {
                if (montado) {
                    setErro(
                        "Não foi possível identificar a disponibilidade. Volte à agenda e tente novamente."
                    );
                    setCarregandoDados(false);
                }
                return;
            }

            try {
                const resposta = await api.get(ROTA_DISPONIBILIDADES, {
                    params: medicoIdParametro
                        ? { medico_id: medicoIdParametro }
                        : undefined,
                });

                const lista = Array.isArray(resposta.data) ? resposta.data : [];
                const encontrada = lista.find((item) => Number(item.id) === id);
                const dados =
                    encontrada ?? (temDadosIniciais ? disponibilidadeInicial : null);

                if (!dados) {
                    throw new Error(
                        "Disponibilidade não encontrada. Volte à agenda e tente novamente."
                    );
                }

                if (montado) preencherFormulario(dados);
            } catch (e) {
                if (!montado) return;

                console.error(
                    "Erro ao carregar disponibilidade:",
                    e.response?.status,
                    e.response?.data ?? e.message
                );

                if (temDadosIniciais) {
                    preencherFormulario(disponibilidadeInicial);
                } else {
                    setErro(
                        obterMensagemErro(
                            e,
                            e.message || "Não foi possível carregar a disponibilidade."
                        )
                    );
                }
            } finally {
                if (montado) setCarregandoDados(false);
            }
        }

        carregarDisponibilidade();

        return () => {
            montado = false;
        };
    }, [id]);

    const alterarDia = (valor) => {
        setErro("");
        setDiaSelecionado(valor);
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

    const salvarAlteracoes = async () => {
        if (enviando || !idValido) return;

        const inicio = converterMinutos(horaInicio);
        const fim = converterMinutos(horaFim);

        if (inicio === null || fim === null) {
            setErro("Informe os horários no formato HH:MM, como 08:00.");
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

        try {
            await api.put(`${ROTA_DISPONIBILIDADES}/${id}`, {
                dia_semana: diaSelecionado,
                hora_inicio: horaInicio,
                hora_fim: horaFim,
                duracao_consulta_minutos: duracao,
                intervalo_minutos: intervalo,
            });

            // A agenda recarrega ao voltar a receber foco
            voltar();
        } catch (e) {
            console.error(
                "Erro ao editar disponibilidade:",
                e.response?.status,
                e.response?.data ?? e.message
            );

            setErro(
                obterMensagemErro(
                    e,
                    "Não foi possível salvar as alterações. Tente novamente."
                )
            );
        } finally {
            setEnviando(false);
        }
    };

    const desativarDisponibilidade = async () => {
        if (enviando || !idValido) return;

        setErro("");
        setEnviando(true);

        try {
            await api.patch(`${ROTA_DISPONIBILIDADES}/${id}/desativar`);
            voltar();
        } catch (e) {
            console.error(
                "Erro ao desativar disponibilidade:",
                e.response?.status,
                e.response?.data ?? e.message
            );

            setConfirmandoDesativar(false);
            setErro(
                obterMensagemErro(
                    e,
                    "Não foi possível desativar a disponibilidade. Tente novamente."
                )
            );
        } finally {
            setEnviando(false);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor="#F8FAFC"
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
                        <ArrowLeft size={22} color="#1E293B" />
                    </TouchableOpacity>

                    <View style={styles.headerText}>
                        <Text style={styles.title}>
                            Editar disponibilidade
                        </Text>

                        <Text style={styles.subtitle}>
                            Atualize a rotina de atendimento
                        </Text>
                    </View>
                </View>

                {carregandoDados ? (
                    <View style={styles.loadingBox}>
                        <ActivityIndicator size="large" color="#2563EB" />

                        <Text style={styles.loadingText}>
                            Carregando disponibilidade...
                        </Text>
                    </View>
                ) : !carregado ? (
                    erro ? (
                        <View style={styles.errorBox} accessibilityRole="alert">
                            <Info size={16} color="#B91C1C" />

                            <Text style={styles.errorText}>{erro}</Text>
                        </View>
                    ) : null
                ) : (
                    <>
                        {/* Identificação do médico */}
                        <View style={styles.doctorCard}>
                            <AvatarAgendaMedico foto={parametros.foto} style={styles.doctorAvatar} tamanhoIcone={25} />

                            <View style={styles.doctorInfo}>
                                <Text style={styles.fieldLabel}>
                                    MÉDICO RESPONSÁVEL
                                </Text>

                                <Text style={styles.doctorName}>
                                    {nomeMedico}
                                </Text>

                                {medico.especialidade ? (
                                    <View style={styles.specialtyRow}>
                                        <Stethoscope size={14} color="#64748B" />

                                        <Text style={styles.doctorSpecialty}>
                                            {medico.especialidade}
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

                        {/* Identificação da edição */}
                        <View style={styles.editInfoBanner}>
                            <View style={styles.editInfoIcon}>
                                <Pencil size={18} color="#2563EB" />
                            </View>

                            <View style={styles.editInfoContent}>
                                <Text style={styles.editInfoTitle}>
                                    Editando regra de atendimento
                                </Text>

                                <Text style={styles.editInfoDescription}>
                                    As alterações valem somente para a
                                    disponibilidade selecionada.
                                </Text>
                            </View>
                        </View>

                        {!ativo ? (
                            <View style={styles.warningBox}>
                                <Info size={16} color="#92400E" />

                                <Text style={styles.warningText}>
                                    Esta disponibilidade está desativada.
                                </Text>
                            </View>
                        ) : null}

                        {/* Etapa 1: Dia da semana */}
                        <View style={styles.sectionHeading}>
                            <View style={styles.stepNumber}>
                                <Text style={styles.stepNumberText}>01</Text>
                            </View>

                            <View style={styles.sectionHeadingText}>
                                <Text style={styles.sectionTitle}>
                                    Dia de atendimento
                                </Text>

                                <Text style={styles.sectionDescription}>
                                    Selecione o dia da semana desta regra.
                                </Text>
                            </View>
                        </View>

                        <View style={styles.sectionCard}>
                            <View style={styles.daysGrid}>
                                {diasSemana.map((dia) => {
                                    const selecionado =
                                        diaSelecionado === dia.valor;

                                    return (
                                        <TouchableOpacity
                                            key={dia.valor}
                                            style={[
                                                styles.dayButton,
                                                selecionado &&
                                                    styles.dayButtonSelected,
                                            ]}
                                            onPress={() => alterarDia(dia.valor)}
                                            disabled={enviando}
                                            activeOpacity={0.7}
                                            accessibilityRole="radio"
                                            accessibilityState={{
                                                selected: selecionado,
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
                                <Info size={15} color="#64748B" />

                                <Text style={styles.selectionHintText}>
                                    Uma regra representa um dia da semana. Para
                                    configurar outros dias, cadastre novas regras.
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
                                    Ajuste o início e o fim do expediente.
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
                                        <Clock3 size={18} color="#2563EB" />

                                        <TextInput
                                            style={styles.timeInput}
                                            value={horaInicio}
                                            onChangeText={alterarHoraInicio}
                                            placeholder="08:00"
                                            placeholderTextColor="#94A3B8"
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
                                        <Clock3 size={18} color="#2563EB" />

                                        <TextInput
                                            style={styles.timeInput}
                                            value={horaFim}
                                            onChangeText={alterarHoraFim}
                                            placeholder="12:00"
                                            placeholderTextColor="#94A3B8"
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
                                Utilize o formato de 24 horas, por exemplo, 08:00.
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
                                    Defina a duração e a pausa entre atendimentos.
                                </Text>
                            </View>
                        </View>

                        <View style={styles.sectionCard}>
                            <View style={styles.optionHeader}>
                                <View style={styles.optionIcon}>
                                    <Timer size={19} color="#2563EB" />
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
                                {opcoesDuracao.map((minutos) => {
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
                                    <Clock3 size={19} color="#2563EB" />
                                </View>

                                <View style={styles.optionHeaderText}>
                                    <Text style={styles.optionTitle}>
                                        Intervalo entre consultas
                                    </Text>

                                    <Text style={styles.optionDescription}>
                                        Pausa entre um paciente e outro
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.optionsGrid}>
                                {opcoesIntervalo.map((minutos) => {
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

                        {/* Resumo atualizado */}
                        <View style={styles.summaryCard}>
                            <View style={styles.summaryHeader}>
                                <View style={styles.summaryIcon}>
                                    <CalendarDays
                                        size={21}
                                        color="#2563EB"
                                    />
                                </View>

                                <View style={styles.summaryHeaderText}>
                                    <Text style={styles.summaryTitle}>
                                        Resumo das alterações
                                    </Text>

                                    <Text style={styles.summarySubtitle}>
                                        Confira a nova configuração
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.summaryDivider} />

                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>
                                    Dia selecionado
                                </Text>

                                <Text style={styles.summaryValue}>
                                    {diaAtual?.nome ?? "Não selecionado"}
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
                        {erro ? (
                            <View style={styles.errorBox} accessibilityRole="alert">
                                <Info size={16} color="#B91C1C" />

                                <Text style={styles.errorText}>{erro}</Text>
                            </View>
                        ) : null}

                        {/* Botões */}
                        <TouchableOpacity
                            style={[
                                styles.saveButton,
                                enviando && styles.disabled,
                            ]}
                            onPress={salvarAlteracoes}
                            disabled={enviando}
                            activeOpacity={0.8}
                        >
                            {enviando && !confirmandoDesativar ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Save size={19} color="#FFFFFF" />
                            )}

                            <Text style={styles.saveButtonText}>
                                {enviando && !confirmandoDesativar
                                    ? "Salvando..."
                                    : "Salvar alterações"}
                            </Text>
                        </TouchableOpacity>

                        {ativo ? (
                            confirmandoDesativar ? (
                                <View style={styles.confirmBox}>
                                    <Text style={styles.confirmText}>
                                        Desativar esta disponibilidade?
                                    </Text>

                                    <View style={styles.confirmActions}>
                                        <TouchableOpacity
                                            style={styles.confirmKeep}
                                            onPress={() =>
                                                setConfirmandoDesativar(false)
                                            }
                                            disabled={enviando}
                                            activeOpacity={0.8}
                                        >
                                            <Text style={styles.confirmKeepText}>
                                                Manter
                                            </Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={[
                                                styles.confirmDeactivate,
                                                enviando && styles.disabled,
                                            ]}
                                            onPress={desativarDisponibilidade}
                                            disabled={enviando}
                                            activeOpacity={0.85}
                                        >
                                            {enviando ? (
                                                <ActivityIndicator color="#FFFFFF" />
                                            ) : (
                                                <Text
                                                    style={
                                                        styles.confirmDeactivateText
                                                    }
                                                >
                                                    Desativar
                                                </Text>
                                            )}
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ) : (
                                <TouchableOpacity
                                    style={[
                                        styles.deactivateButton,
                                        enviando && styles.disabled,
                                    ]}
                                    onPress={() => setConfirmandoDesativar(true)}
                                    disabled={enviando}
                                    activeOpacity={0.8}
                                >
                                    <Power size={18} color="#DC2626" />

                                    <Text style={styles.deactivateButtonText}>
                                        Desativar disponibilidade
                                    </Text>
                                </TouchableOpacity>
                            )
                        ) : null}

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
                            <Info size={15} color="#64748B" />

                            <Text style={styles.footerNoteText}>
                                Dois períodos do mesmo dia não podem se
                                sobrepor. Se isso acontecer, o sistema avisa
                                ao tentar salvar.
                            </Text>
                        </View>
                    </>
                )}
            </ScrollView>
        </View>
    );
}