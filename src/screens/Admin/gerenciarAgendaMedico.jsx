import AvatarAgendaMedico from "../../components/AvatarAgendaMedico";
import { useCallback, useState } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    ActivityIndicator,
    StyleSheet,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import {
    ArrowLeft,
    CalendarDays,
    Clock3,
    Plus,
    Stethoscope,
    Pencil,
    MoreVertical,
    CircleCheck,
    CalendarClock,
    Timer,
    Info,
    CalendarOff,
} from "lucide-react-native";

import { api } from "../../services/api";
import styles from "../../styles/Admin/gerenciarAgendaMedico";

/* ---------- Configurações ---------- */
// Caminho em que o router de disponibilidades está montado no index.js do backend
const ROTA_DISPONIBILIDADES = "/disponibilidadesMedicos";

// Caminho em que o router de bloqueios de agenda está montado no index.js do backend
const ROTA_BLOQUEIOS = "/bloqueiosAgendaMedico";

// dia_semana no banco: 0 = domingo ... 6 = sábado (a lista é exibida de segunda a domingo)
const diasSemana = [
    { valor: 1, nome: "Segunda-feira", abreviacao: "SEG" },
    { valor: 2, nome: "Terça-feira", abreviacao: "TER" },
    { valor: 3, nome: "Quarta-feira", abreviacao: "QUA" },
    { valor: 4, nome: "Quinta-feira", abreviacao: "QUI" },
    { valor: 5, nome: "Sexta-feira", abreviacao: "SEX" },
    { valor: 6, nome: "Sábado", abreviacao: "SÁB" },
    { valor: 0, nome: "Domingo", abreviacao: "DOM" },
];

const filtros = [
    { label: "Todas", value: "todas" },
    { label: "Ativas", value: "ativas" },
    { label: "Inativas", value: "inativas" },
];

/* ---------- Funções de apoio ---------- */
const obterDia = (valor) =>
    diasSemana.find((dia) => dia.valor === Number(valor));

// O MySQL devolve TIME como "08:00:00"; a tela mostra "08:00"
const formatarHorario = (horario) => String(horario ?? "").slice(0, 5);

// O campo ativo chega como 1/0 (tinyint) do MySQL
const converterAtivo = (valor) =>
    valor === 1 || valor === true || valor === "1";

const ordenarDisponibilidades = (lista) =>
    [...lista].sort((a, b) => {
        const ordemA = diasSemana.findIndex(
            (dia) => dia.valor === Number(a.dia_semana)
        );
        const ordemB = diasSemana.findIndex(
            (dia) => dia.valor === Number(b.dia_semana)
        );

        if (ordemA !== ordemB) {
            return ordemA - ordemB;
        }

        return formatarHorario(a.hora_inicio).localeCompare(
            formatarHorario(b.hora_inicio)
        );
    });

// A API responde com { erro } em algumas rotas e { mensagem } em outras
const obterMensagemErro = (erro, padrao) => {
    const dados = erro?.response?.data;

    if (dados?.erro || dados?.mensagem) {
        return dados.erro ?? dados.mensagem;
    }

    // Resposta em HTML ("Cannot PATCH /...") = o caminho não existe no backend
    if (erro?.response?.status === 404) {
        return `Rota não encontrada no servidor (${String(
            erro.config?.method
        ).toUpperCase()} ${erro.config?.url}).`;
    }

    if (erro?.response) {
        return `O servidor respondeu com erro ${erro.response.status}.`;
    }

    if (erro?.message === "Network Error") {
        return "Não foi possível conectar ao servidor. Verifique sua conexão.";
    }

    return padrao;
};

/* ---------- Bloqueios da agenda ---------- */
const abas = [
    { label: "Disponibilidades", value: "disponibilidades", icone: CalendarDays },
    { label: "Bloqueios", value: "bloqueios", icone: CalendarOff },
];

const filtrosBloqueio = [
    { label: "Todos", value: "todos" },
    { label: "Ativos", value: "ativos" },
    { label: "Inativos", value: "inativos" },
];

const MESES_ABREVIADOS = [
    "JAN", "FEV", "MAR", "ABR", "MAI", "JUN",
    "JUL", "AGO", "SET", "OUT", "NOV", "DEZ",
];

// "2026-11-12" -> { ano: 2026, mes: 11, dia: 12 } (sem usar Date, evita problemas de fuso)
const separarData = (data) => {
    const [ano, mes, dia] = String(data ?? "").split("-").map(Number);

    return { ano, mes, dia };
};

const formatarData = (data) => {
    const { ano, mes, dia } = separarData(data);

    if (!ano || !mes || !dia) return "—";

    return `${String(dia).padStart(2, "0")}/${String(mes).padStart(
        2,
        "0"
    )}/${ano}`;
};

// "Quinta-feira, 12/11/2026" (reaproveita a lista diasSemana)
const formatarDataComDia = (data) => {
    const { ano, mes, dia } = separarData(data);

    if (!ano || !mes || !dia) return "—";

    const nomeDia = obterDia(new Date(ano, mes - 1, dia).getDay())?.nome;

    return nomeDia
        ? `${nomeDia}, ${formatarData(data)}`
        : formatarData(data);
};

// Extrai { data: "YYYY-MM-DD", hora: "HH:mm" } de um DATETIME devolvido pela API.
// Aceita "2026-11-12 08:00:00" e ISO com fuso ("2026-11-12T11:00:00.000Z").
const extrairDataHora = (valor) => {
    if (!valor) return null;

    const texto = String(valor);

    if (/Z$|[+-]\d{2}:\d{2}$/.test(texto)) {
        const data = new Date(texto);

        if (Number.isNaN(data.getTime())) return null;

        const dois = (n) => String(n).padStart(2, "0");

        return {
            data: `${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(
                data.getDate()
            )}`,
            hora: `${dois(data.getHours())}:${dois(data.getMinutes())}`,
        };
    }

    const partes = texto.match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})/);

    return partes ? { data: partes[1], hora: partes[2] } : null;
};

// A API devolve data_hora_inicio / data_hora_fim; a tela trabalha com data + horários
const normalizarBloqueio = (bloqueio) => {
    const inicio = extrairDataHora(bloqueio.data_hora_inicio);
    const fim = extrairDataHora(bloqueio.data_hora_fim);
    const mesmoDia = Boolean(inicio && fim && inicio.data === fim.data);

    return {
        ...bloqueio,
        data: inicio?.data ?? "",
        hora_inicio: inicio?.hora ?? "",
        data_fim: fim?.data ?? inicio?.data ?? "",
        hora_fim: fim?.hora ?? "",
        dia_inteiro: mesmoDia && inicio.hora === "00:00" && fim.hora === "23:59",
    };
};

const descreverHorarioBloqueio = (bloqueio) => {
    if (bloqueio.dia_inteiro) return "Dia inteiro";

    // Bloqueio que atravessa mais de um dia
    if (bloqueio.data_fim && bloqueio.data_fim !== bloqueio.data) {
        return `${formatarData(bloqueio.data).slice(0, 5)} ${formatarHorario(
            bloqueio.hora_inicio
        )} até ${formatarData(bloqueio.data_fim).slice(0, 5)} ${formatarHorario(
            bloqueio.hora_fim
        )}`;
    }

    return `${formatarHorario(bloqueio.hora_inicio)} às ${formatarHorario(
        bloqueio.hora_fim
    )}`;
};

const ordenarBloqueios = (lista) =>
    [...lista].sort((a, b) => {
        if (a.data !== b.data) {
            return String(a.data).localeCompare(String(b.data));
        }

        return formatarHorario(a.hora_inicio).localeCompare(
            formatarHorario(b.hora_inicio)
        );
    });

/*
 * Parâmetros esperados na navegação (enviados pela tela de médicos):
 * navigation.navigate("GerenciarAgendaMedico", { medicoId, nome, especialidade, crm, uf })
 */
export default function GerenciarAgendaMedico({
    navigation,
    route,
}) {
    const medico = route?.params ?? {};

    const medicoId = Number(medico.medicoId ?? medico.id);
    const medicoIdentificado = Number.isInteger(medicoId) && medicoId > 0;

    const [disponibilidades, setDisponibilidades] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [erroAcao, setErroAcao] = useState("");
    const [processandoId, setProcessandoId] = useState(null);

    const [filtro, setFiltro] = useState("todas");

    // Confirmação de ativar/desativar: { item, ativar }
    const [acaoPendente, setAcaoPendente] = useState(null);

    // Aba ativa e estados da seção de bloqueios
    const [abaAtiva, setAbaAtiva] = useState("disponibilidades");
    const [bloqueios, setBloqueios] = useState([]);
    const [carregandoBloqueios, setCarregandoBloqueios] = useState(true);
    const [processandoBloqueioId, setProcessandoBloqueioId] = useState(null);
    const [erroAcaoBloqueio, setErroAcaoBloqueio] = useState("");
    const [erroBloqueios, setErroBloqueios] = useState("");
    const [filtroBloqueio, setFiltroBloqueio] = useState("todos");
    const [bloqueioPendente, setBloqueioPendente] = useState(null);

    // Dados do médico: parâmetros da navegação e, se faltar algo, o que a API devolve
    const primeiraDisponibilidade = disponibilidades[0];
    const nomeMedico =
        medico.nome ??
        primeiraDisponibilidade?.nome_medico ??
        "Médico não identificado";
    const especialidade =
        medico.especialidade ?? primeiraDisponibilidade?.especialidade;
    const numeroCrm = medico.crm ?? primeiraDisponibilidade?.crm;
    const ufCrm = medico.uf ?? primeiraDisponibilidade?.uf_crm;
    const crm = numeroCrm
        ? ufCrm
            ? `${numeroCrm} / ${ufCrm}`
            : String(numeroCrm)
        : null;

    const carregarDisponibilidades = useCallback(async () => {
        if (!medicoIdentificado) {
            setCarregando(false);
            return;
        }

        try {
            const resposta = await api.get(ROTA_DISPONIBILIDADES, {
                params: { medico_id: medicoId },
            });

            setDisponibilidades(
                Array.isArray(resposta.data)
                    ? ordenarDisponibilidades(resposta.data)
                    : []
            );
            setErro("");
        } catch (e) {
            console.error(
                "Erro ao listar disponibilidades:",
                e.response?.status,
                e.response?.data ?? e.message
            );

            setErro(
                obterMensagemErro(
                    e,
                    "Não foi possível carregar as disponibilidades."
                )
            );
        } finally {
            setCarregando(false);
        }
    }, [medicoId, medicoIdentificado]);

    // Recarrega sempre que a tela volta a receber foco (após cadastrar ou editar)
    useFocusEffect(
        useCallback(() => {
            carregarDisponibilidades();
        }, [carregarDisponibilidades])
    );

    const carregarBloqueios = useCallback(async () => {
        if (!medicoIdentificado) {
            setCarregandoBloqueios(false);
            return;
        }

        try {
            const resposta = await api.get(ROTA_BLOQUEIOS, {
                params: { id_medico: medicoId },
            });

            setBloqueios(
                Array.isArray(resposta.data)
                    ? ordenarBloqueios(resposta.data.map(normalizarBloqueio))
                    : []
            );
            setErroBloqueios("");
        } catch (e) {
            console.error(
                "Erro ao listar bloqueios:",
                e.response?.status,
                e.response?.data ?? e.message
            );

            setErroBloqueios(
                obterMensagemErro(e, "Não foi possível carregar os bloqueios.")
            );
        } finally {
            setCarregandoBloqueios(false);
        }
    }, [medicoId, medicoIdentificado]);

    // Recarrega os bloqueios sempre que a tela volta a receber foco
    useFocusEffect(
        useCallback(() => {
            carregarBloqueios();
        }, [carregarBloqueios])
    );

    const disponibilidadesFiltradas = disponibilidades.filter((item) => {
        const ativo = converterAtivo(item.ativo);

        if (filtro === "ativas") return ativo;
        if (filtro === "inativas") return !ativo;
        return true;
    });

    const quantidadeAtivas = disponibilidades.filter((item) =>
        converterAtivo(item.ativo)
    ).length;

    const quantidadeBloqueiosAtivos = bloqueios.filter((item) =>
        converterAtivo(item.ativo)
    ).length;

    const bloqueiosFiltrados = ordenarBloqueios(bloqueios).filter((item) => {
        const ativo = converterAtivo(item.ativo);

        if (filtroBloqueio === "ativos") return ativo;
        if (filtroBloqueio === "inativos") return !ativo;
        return true;
    });

    // Os indicadores acompanham a aba selecionada
    const abaBloqueios = abaAtiva === "bloqueios";
    const totalCadastrados = abaBloqueios
        ? bloqueios.length
        : disponibilidades.length;
    const totalAtivos = abaBloqueios
        ? quantidadeBloqueiosAtivos
        : quantidadeAtivas;
    const totalInativos = totalCadastrados - totalAtivos;

    const abrirConfirmacao = (item, ativar) => {
        setErroAcao("");
        setAcaoPendente({ item, ativar });
    };

    const fecharConfirmacao = () => {
        setAcaoPendente(null);
    };

    const confirmarAcao = async () => {
        if (!acaoPendente) return;

        const { item, ativar } = acaoPendente;

        setAcaoPendente(null);
        setProcessandoId(item.id);
        setErroAcao("");

        try {
            await api.patch(
                `${ROTA_DISPONIBILIDADES}/${item.id}/${
                    ativar ? "ativar" : "desativar"
                }`
            );

            await carregarDisponibilidades();
        } catch (e) {
            console.error(
                `Erro ao ${ativar ? "ativar" : "desativar"} disponibilidade:`,
                e.response?.status,
                e.response?.data ?? e.message
            );

            setErroAcao(
                obterMensagemErro(
                    e,
                    `Não foi possível ${
                        ativar ? "ativar" : "desativar"
                    } a disponibilidade.`
                )
            );
        } finally {
            setProcessandoId(null);
        }
    };

    const abrirCadastro = () => {
        navigation.navigate("CadastrarDisponibilidade", {
            medicoId,
            nome: medico.nome ?? primeiraDisponibilidade?.nome_medico,
            especialidade,
            crm: numeroCrm,
            uf: ufCrm,
            foto: medico.foto,
        });
    };

    const editarDisponibilidade = (item) => {
        navigation.navigate("EditarDisponibilidade", {
            disponibilidade: item,
            medicoId,
            nome: medico.nome ?? primeiraDisponibilidade?.nome_medico,
            especialidade,
            crm: numeroCrm,
            uf: ufCrm,
            foto: medico.foto,
        });
    };

    /* ---------- Bloqueios ---------- */
    const parametrosMedico = {
        medicoId,
        nome: medico.nome ?? primeiraDisponibilidade?.nome_medico,
        especialidade,
        crm: numeroCrm,
        uf: ufCrm,
    };

    // Navegações provisórias: as telas ainda precisam ser criadas e registradas no navigator
    const abrirCadastroBloqueio = () => {
        navigation.navigate("AdicionarBloqueioAgenda", parametrosMedico);
    };

    const editarBloqueio = (item) => {
        navigation.navigate("EditarBloqueioAgenda", {
            bloqueio: item,
            ...parametrosMedico,
        });
    };

    // PATCH /bloqueiosAgendaMedico/:id/status  { ativo: boolean }
    const alterarStatusBloqueio = async (id, ativo) => {
        setProcessandoBloqueioId(id);
        setErroAcaoBloqueio("");

        try {
            await api.patch(`${ROTA_BLOQUEIOS}/${id}/status`, { ativo });

            await carregarBloqueios();
        } catch (e) {
            console.error(
                `Erro ao ${ativo ? "ativar" : "desativar"} bloqueio:`,
                e.response?.status,
                e.response?.data ?? e.message
            );

            setErroAcaoBloqueio(
                obterMensagemErro(
                    e,
                    `Não foi possível ${
                        ativo ? "ativar" : "desativar"
                    } o bloqueio.`
                )
            );
        } finally {
            setProcessandoBloqueioId(null);
        }
    };

    const abrirConfirmacaoBloqueio = (item) => {
        setErroAcaoBloqueio("");
        setBloqueioPendente(item);
    };

    const fecharConfirmacaoBloqueio = () => {
        setBloqueioPendente(null);
    };

    const confirmarDesativacaoBloqueio = () => {
        if (!bloqueioPendente) return;

        const { id } = bloqueioPendente;

        setBloqueioPendente(null);
        alterarStatusBloqueio(id, false);
    };

    const voltar = () => {
        if (navigation?.canGoBack()) {
            navigation.goBack();
        }
    };

    const itemConfirmacao = acaoPendente?.item;
    const diaConfirmacao = itemConfirmacao
        ? obterDia(itemConfirmacao.dia_semana)
        : null;

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor="#EFF0EE"
                barStyle="dark-content"
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Cabeçalho */}
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={voltar}
                        activeOpacity={0.7}
                        accessibilityRole="button"
                        accessibilityLabel="Voltar"
                    >
                        <ArrowLeft size={22} color="#1D3329" />
                    </TouchableOpacity>

                    <View style={styles.headerText}>
                        <Text style={styles.title}>
                            Gerenciar agenda
                        </Text>

                        <Text style={styles.subtitle}>
                            Disponibilidades e horários médicos
                        </Text>
                    </View>
                </View>

                {/* Identificação do médico */}
                <View style={styles.doctorCard}>
                    <AvatarAgendaMedico foto={medico.foto} style={styles.doctorAvatar} tamanhoIcone={28} />

                    <View style={styles.doctorInfo}>
                        <Text style={styles.doctorName}>
                            {nomeMedico}
                        </Text>

                        {especialidade ? (
                            <View style={styles.specialtyRow}>
                                <Stethoscope
                                    size={14}
                                    color="#6B7D73"
                                />

                                <Text style={styles.doctorSpecialty}>
                                    {especialidade}
                                </Text>
                            </View>
                        ) : null}

                        {crm ? (
                            <Text style={styles.crm}>CRM: {crm}</Text>
                        ) : null}
                    </View>

                    <View style={styles.doctorBadge}>
                        <CircleCheck size={15} color="#2B5443" />

                        <Text style={styles.doctorBadgeText}>
                            Médico
                        </Text>
                    </View>
                </View>

                {!medicoIdentificado ? (
                    <View style={styles.errorBox} accessibilityRole="alert">
                        <Info size={16} color="#B54A4A" />

                        <Text style={styles.errorText}>
                            Médico não identificado. Volte à lista e selecione
                            um médico.
                        </Text>
                    </View>
                ) : (
                    <>
                        {/* Indicadores */}
                        {!(abaBloqueios ? carregandoBloqueios : carregando) ? (
                            <View style={styles.statsContainer}>
                                <View style={styles.statCard}>
                                    <View style={styles.statIconBrand}>
                                        <CalendarDays
                                            size={19}
                                            color="#2B5443"
                                        />
                                    </View>

                                    <Text style={styles.statNumber}>
                                        {totalCadastrados}
                                    </Text>

                                    <Text style={styles.statLabel}>
                                        Cadastradas
                                    </Text>
                                </View>

                                <View style={styles.statCard}>
                                    <View style={styles.statIconGreen}>
                                        <CircleCheck
                                            size={19}
                                            color="#2F6B50"
                                        />
                                    </View>

                                    <Text style={styles.statNumber}>
                                        {totalAtivos}
                                    </Text>

                                    <Text style={styles.statLabel}>
                                        Ativas
                                    </Text>
                                </View>

                                <View style={styles.statCard}>
                                    <View style={styles.statIconGray}>
                                        <Clock3
                                            size={19}
                                            color="#6B7D73"
                                        />
                                    </View>

                                    <Text style={styles.statNumber}>
                                        {totalInativos}
                                    </Text>

                                    <Text style={styles.statLabel}>
                                        Inativas
                                    </Text>
                                </View>
                            </View>
                        ) : null}

                        {/* Abas */}
                        <View style={styles.tabs} accessibilityRole="tablist">
                            {abas.map((aba) => {
                                const selecionada = abaAtiva === aba.value;
                                const Icone = aba.icone;

                                return (
                                    <TouchableOpacity
                                        key={aba.value}
                                        style={[
                                            styles.tabButton,
                                            selecionada && styles.tabButtonActive,
                                        ]}
                                        onPress={() => setAbaAtiva(aba.value)}
                                        activeOpacity={0.7}
                                        accessibilityRole="tab"
                                        accessibilityState={{ selected: selecionada }}
                                    >
                                        <Icone
                                            size={16}
                                            color={selecionada ? "#2B5443" : "#6B7D73"}
                                        />

                                        <Text
                                            style={[
                                                styles.tabText,
                                                selecionada && styles.tabTextActive,
                                            ]}
                                        >
                                            {aba.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        {abaAtiva === "disponibilidades" ? (
                            <>
                                {/* Disponibilidades */}
                                <View style={styles.sectionHeader}>
                                    <View style={styles.sectionTitleContainer}>
                                        <Text style={styles.sectionTitle}>
                                            Disponibilidades
                                        </Text>

                                        <Text style={styles.sectionDescription}>
                                            Horários semanais de atendimento
                                        </Text>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.addButton}
                                        onPress={abrirCadastro}
                                        activeOpacity={0.8}
                                    >
                                        <Plus size={19} color="#FFFFFF" />

                                        <Text style={styles.addButtonText}>
                                            Adicionar
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                {/* Filtros */}
                                <View style={styles.filters}>
                                    {filtros.map((item) => {
                                        const selecionado = filtro === item.value;

                                        return (
                                            <TouchableOpacity
                                                key={item.value}
                                                style={[
                                                    styles.filterButton,
                                                    selecionado &&
                                                        styles.filterButtonActive,
                                                ]}
                                                onPress={() => setFiltro(item.value)}
                                                activeOpacity={0.7}
                                            >
                                                <Text
                                                    style={[
                                                        styles.filterText,
                                                        selecionado &&
                                                            styles.filterTextActive,
                                                    ]}
                                                >
                                                    {item.label}
                                                </Text>
                                            </TouchableOpacity>
                                        );
                                    })}
                                </View>

                                {/* Mensagens */}
                                {erroAcao ? (
                                    <View
                                        style={styles.errorBox}
                                        accessibilityRole="alert"
                                    >
                                        <Info size={16} color="#B54A4A" />

                                        <Text style={styles.errorText}>
                                            {erroAcao}
                                        </Text>
                                    </View>
                                ) : null}

                                {erro ? (
                                    <View
                                        style={styles.errorBox}
                                        accessibilityRole="alert"
                                    >
                                        <Info size={16} color="#B54A4A" />

                                        <View style={styles.errorContent}>
                                            <Text style={styles.errorTextBlock}>
                                                {erro}
                                            </Text>

                                            <TouchableOpacity
                                                onPress={carregarDisponibilidades}
                                                activeOpacity={0.7}
                                            >
                                                <Text style={styles.retryText}>
                                                    Tentar novamente
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                ) : null}

                                {/* Lista de disponibilidades */}
                                {carregando ? (
                                    <View style={styles.loadingBox}>
                                        <ActivityIndicator
                                            size="large"
                                            color="#2B5443"
                                        />

                                        <Text style={styles.loadingText}>
                                            Carregando disponibilidades...
                                        </Text>
                                    </View>
                                ) : disponibilidadesFiltradas.length > 0 ? (
                                    disponibilidadesFiltradas.map((item) => {
                                        const dia = obterDia(item.dia_semana);
                                        const ativo = converterAtivo(item.ativo);
                                        const processando = processandoId === item.id;

                                        return (
                                            <View
                                                key={item.id}
                                                style={[
                                                    styles.availabilityCard,
                                                    processando && styles.processing,
                                                ]}
                                            >
                                                <View style={styles.availabilityTop}>
                                                    <View style={styles.dayContainer}>
                                                        <View
                                                            style={[
                                                                styles.dayBadge,
                                                                !ativo &&
                                                                    styles.dayBadgeInactive,
                                                            ]}
                                                        >
                                                            <Text
                                                                style={[
                                                                    styles.dayBadgeText,
                                                                    !ativo &&
                                                                        styles.dayBadgeTextInactive,
                                                                ]}
                                                            >
                                                                {dia?.abreviacao ?? "—"}
                                                            </Text>
                                                        </View>

                                                        <View style={styles.dayInfo}>
                                                            <Text style={styles.dayName}>
                                                                {dia?.nome ??
                                                                    "Dia não identificado"}
                                                            </Text>

                                                            <View
                                                                style={[
                                                                    styles.statusBadge,
                                                                    ativo
                                                                        ? styles.statusActive
                                                                        : styles.statusInactive,
                                                                ]}
                                                            >
                                                                <View
                                                                    style={[
                                                                        styles.statusDot,
                                                                        ativo
                                                                            ? styles.statusDotActive
                                                                            : styles.statusDotInactive,
                                                                    ]}
                                                                />

                                                                <Text
                                                                    style={[
                                                                        styles.statusText,
                                                                        ativo
                                                                            ? styles.statusTextActive
                                                                            : styles.statusTextInactive,
                                                                    ]}
                                                                >
                                                                    {ativo
                                                                        ? "Ativa"
                                                                        : "Inativa"}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                    </View>

                                                    <TouchableOpacity
                                                        style={styles.moreButton}
                                                        onPress={() =>
                                                            editarDisponibilidade(item)
                                                        }
                                                        disabled={processando}
                                                        activeOpacity={0.7}
                                                        accessibilityLabel="Editar disponibilidade"
                                                    >
                                                        <MoreVertical
                                                            size={21}
                                                            color="#6B7D73"
                                                        />
                                                    </TouchableOpacity>
                                                </View>

                                                <View style={styles.cardDivider} />

                                                <View style={styles.timeRow}>
                                                    <View style={styles.timeIcon}>
                                                        <Clock3
                                                            size={17}
                                                            color="#2B5443"
                                                        />
                                                    </View>

                                                    <View style={styles.timeInfo}>
                                                        <Text style={styles.timeLabel}>
                                                            Horário de atendimento
                                                        </Text>

                                                        <Text style={styles.timeValue}>
                                                            {formatarHorario(
                                                                item.hora_inicio
                                                            )}{" "}
                                                            às{" "}
                                                            {formatarHorario(
                                                                item.hora_fim
                                                            )}
                                                        </Text>
                                                    </View>
                                                </View>

                                                <View style={styles.detailsRow}>
                                                    <View style={styles.detailItem}>
                                                        <Timer
                                                            size={16}
                                                            color="#6B7D73"
                                                        />

                                                        <Text style={styles.detailText}>
                                                            Consulta:{" "}
                                                            {
                                                                item.duracao_consulta_minutos
                                                            }{" "}
                                                            min
                                                        </Text>
                                                    </View>

                                                    <View style={styles.detailItem}>
                                                        <Clock3
                                                            size={16}
                                                            color="#6B7D73"
                                                        />

                                                        <Text style={styles.detailText}>
                                                            Intervalo:{" "}
                                                            {item.intervalo_minutos} min
                                                        </Text>
                                                    </View>
                                                </View>

                                                <View style={styles.cardActions}>
                                                    <TouchableOpacity
                                                        style={styles.editButton}
                                                        onPress={() =>
                                                            editarDisponibilidade(item)
                                                        }
                                                        disabled={processando}
                                                        activeOpacity={0.7}
                                                    >
                                                        <Pencil
                                                            size={16}
                                                            color="#2B5443"
                                                        />

                                                        <Text
                                                            style={
                                                                styles.editButtonText
                                                            }
                                                        >
                                                            Editar
                                                        </Text>
                                                    </TouchableOpacity>

                                                    <TouchableOpacity
                                                        style={[
                                                            styles.statusActionButton,
                                                            ativo
                                                                ? styles.deactivateButton
                                                                : styles.activateButton,
                                                        ]}
                                                        onPress={() =>
                                                            abrirConfirmacao(
                                                                item,
                                                                !ativo
                                                            )
                                                        }
                                                        disabled={processando}
                                                        activeOpacity={0.7}
                                                    >
                                                        {processando ? (
                                                            <ActivityIndicator
                                                                size="small"
                                                                color="#6B7D73"
                                                            />
                                                        ) : (
                                                            <Text
                                                                style={[
                                                                    styles.statusActionText,
                                                                    ativo
                                                                        ? styles.deactivateText
                                                                        : styles.activateText,
                                                                ]}
                                                            >
                                                                {ativo
                                                                    ? "Desativar"
                                                                    : "Ativar"}
                                                            </Text>
                                                        )}
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        );
                                    })
                                ) : !erro ? (
                                    <View style={styles.emptyState}>
                                        <CalendarDays
                                            size={35}
                                            color="#93A399"
                                        />

                                        <Text style={styles.emptyTitle}>
                                            Nenhuma disponibilidade encontrada
                                        </Text>

                                        <Text style={styles.emptyDescription}>
                                            {disponibilidades.length === 0
                                                ? "Este médico ainda não possui disponibilidades cadastradas. Toque em Adicionar para criar a primeira."
                                                : "Não há regras para o filtro selecionado."}
                                        </Text>
                                    </View>
                                ) : null}

                                <View style={styles.footerNote}>
                                    <CalendarClock
                                        size={16}
                                        color="#6B7D73"
                                    />

                                    <Text style={styles.footerNoteText}>
                                        As disponibilidades definem a rotina semanal
                                        de atendimento do profissional.
                                    </Text>
                                </View>
                            </>
                        ) : (
                            <>
                                {/* Bloqueios */}
                                <View style={styles.sectionHeader}>
                                    <View style={styles.sectionTitleContainer}>
                                        <Text style={styles.sectionTitle}>Bloqueios</Text>

                                        <Text style={styles.sectionDescription}>
                                            Datas e horários indisponíveis para consultas
                                        </Text>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.addButton}
                                        onPress={abrirCadastroBloqueio}
                                        activeOpacity={0.8}
                                    >
                                        <Plus size={19} color="#FFFFFF" />

                                        <Text style={styles.addButtonText}>Adicionar bloqueio</Text>
                                    </TouchableOpacity>
                                </View>

                                {/* Filtros */}
                                <View style={styles.filters}>
                                    {filtrosBloqueio.map((item) => {
                                        const selecionado = filtroBloqueio === item.value;

                                        return (
                                            <TouchableOpacity
                                                key={item.value}
                                                style={[
                                                    styles.filterButton,
                                                    selecionado && styles.filterButtonActive,
                                                ]}
                                                onPress={() => setFiltroBloqueio(item.value)}
                                                activeOpacity={0.7}
                                            >
                                                <Text
                                                    style={[
                                                        styles.filterText,
                                                        selecionado && styles.filterTextActive,
                                                    ]}
                                                >
                                                    {item.label}
                                                </Text>
                                            </TouchableOpacity>
                                        );
                                    })}
                                </View>

                                {erroAcaoBloqueio ? (
                                    <View
                                        style={styles.errorBox}
                                        accessibilityRole="alert"
                                    >
                                        <Info size={16} color="#B54A4A" />

                                        <Text style={styles.errorText}>
                                            {erroAcaoBloqueio}
                                        </Text>
                                    </View>
                                ) : null}

                                {erroBloqueios ? (
                                    <View
                                        style={styles.errorBox}
                                        accessibilityRole="alert"
                                    >
                                        <Info size={16} color="#B54A4A" />

                                        <View style={styles.errorContent}>
                                            <Text style={styles.errorTextBlock}>
                                                {erroBloqueios}
                                            </Text>

                                            <TouchableOpacity
                                                onPress={carregarBloqueios}
                                                activeOpacity={0.7}
                                            >
                                                <Text style={styles.retryText}>
                                                    Tentar novamente
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                ) : null}

                                {/* Lista de bloqueios */}
                                {carregandoBloqueios ? (
                                    <View style={styles.loadingBox}>
                                        <ActivityIndicator
                                            size="large"
                                            color="#2B5443"
                                        />

                                        <Text style={styles.loadingText}>
                                            Carregando bloqueios...
                                        </Text>
                                    </View>
                                ) : bloqueiosFiltrados.length > 0 ? (
                                    bloqueiosFiltrados.map((item) => {
                                        const ativo = converterAtivo(item.ativo);
                                        const { dia, mes } = separarData(item.data);
                                        const processando = processandoBloqueioId === item.id;

                                        return (
                                            <View
                                                key={item.id}
                                                style={[
                                                    styles.availabilityCard,
                                                    processando && styles.processing,
                                                ]}
                                            >
                                                <View style={styles.availabilityTop}>
                                                    <View style={styles.dayContainer}>
                                                        <View
                                                            style={[
                                                                styles.dayBadge,
                                                                !ativo && styles.dayBadgeInactive,
                                                            ]}
                                                        >
                                                            <Text
                                                                style={[
                                                                    styles.blockDayNumber,
                                                                    !ativo && styles.dayBadgeTextInactive,
                                                                ]}
                                                            >
                                                                {dia ?? "—"}
                                                            </Text>

                                                            <Text
                                                                style={[
                                                                    styles.blockMonthText,
                                                                    !ativo && styles.dayBadgeTextInactive,
                                                                ]}
                                                            >
                                                                {MESES_ABREVIADOS[mes - 1] ?? ""}
                                                            </Text>
                                                        </View>

                                                        <View style={styles.dayInfo}>
                                                            <Text style={styles.dayName} numberOfLines={2}>
                                                                {item.motivo}
                                                            </Text>

                                                            <View
                                                                style={[
                                                                    styles.statusBadge,
                                                                    ativo
                                                                        ? styles.statusActive
                                                                        : styles.statusInactive,
                                                                ]}
                                                            >
                                                                <View
                                                                    style={[
                                                                        styles.statusDot,
                                                                        ativo
                                                                            ? styles.statusDotActive
                                                                            : styles.statusDotInactive,
                                                                    ]}
                                                                />

                                                                <Text
                                                                    style={[
                                                                        styles.statusText,
                                                                        ativo
                                                                            ? styles.statusTextActive
                                                                            : styles.statusTextInactive,
                                                                    ]}
                                                                >
                                                                    {ativo ? "Ativo" : "Inativo"}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                    </View>

                                                    <TouchableOpacity
                                                        style={styles.moreButton}
                                                        onPress={() => editarBloqueio(item)}
                                                        activeOpacity={0.7}
                                                        accessibilityLabel="Editar bloqueio"
                                                    >
                                                        <MoreVertical size={21} color="#6B7D73" />
                                                    </TouchableOpacity>
                                                </View>

                                                <View style={styles.cardDivider} />

                                                <View style={styles.timeRow}>
                                                    <View style={styles.timeIcon}>
                                                        <Clock3 size={17} color="#2B5443" />
                                                    </View>

                                                    <View style={styles.timeInfo}>
                                                        <Text style={styles.timeLabel}>
                                                            Horário bloqueado
                                                        </Text>

                                                        <Text style={styles.timeValue}>
                                                            {descreverHorarioBloqueio(item)}
                                                        </Text>
                                                    </View>
                                                </View>

                                                <View style={styles.detailsRow}>
                                                    <View style={styles.detailItem}>
                                                        <CalendarDays size={16} color="#6B7D73" />

                                                        <Text style={styles.detailText}>
                                                            {formatarDataComDia(item.data)}
                                                        </Text>
                                                    </View>
                                                </View>

                                                <View style={styles.cardActions}>
                                                    <TouchableOpacity
                                                        style={styles.editButton}
                                                        onPress={() => editarBloqueio(item)}
                                                        activeOpacity={0.7}
                                                    >
                                                        <Pencil size={16} color="#2B5443" />

                                                        <Text style={styles.editButtonText}>Editar</Text>
                                                    </TouchableOpacity>

                                                    <TouchableOpacity
                                                        style={[
                                                            styles.statusActionButton,
                                                            ativo
                                                                ? styles.deactivateButton
                                                                : styles.activateButton,
                                                        ]}
                                                        onPress={() =>
                                                            ativo
                                                                ? abrirConfirmacaoBloqueio(item)
                                                                : alterarStatusBloqueio(item.id, true)
                                                        }
                                                        disabled={processando}
                                                        activeOpacity={0.7}
                                                    >
                                                        {processando ? (
                                                            <ActivityIndicator
                                                                size="small"
                                                                color="#6B7D73"
                                                            />
                                                        ) : (
                                                            <Text
                                                                style={[
                                                                    styles.statusActionText,
                                                                    ativo
                                                                        ? styles.deactivateText
                                                                        : styles.activateText,
                                                                ]}
                                                            >
                                                                {ativo ? "Desativar" : "Ativar"}
                                                            </Text>
                                                        )}
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        );
                                    })
                                ) : !erroBloqueios ? (
                                    <View style={styles.emptyState}>
                                        <CalendarOff size={35} color="#93A399" />

                                        <Text style={styles.emptyTitle}>Nenhum bloqueio encontrado</Text>

                                        <Text style={styles.emptyDescription}>
                                            {bloqueios.length === 0
                                                ? "Este médico ainda não possui bloqueios cadastrados. Toque em Adicionar bloqueio para criar o primeiro."
                                                : "Não há bloqueios para o filtro selecionado."}
                                        </Text>
                                    </View>
                                ) : null}

                                <View style={styles.footerNote}>
                                    <CalendarOff size={16} color="#6B7D73" />

                                    <Text style={styles.footerNoteText}>
                                        Os bloqueios impedem agendamentos em datas e horários específicos,
                                        sem alterar a rotina semanal de atendimento.
                                    </Text>
                                </View>
                            </>
                        )}
                    </>
                )}
            </ScrollView>

            {/* Confirmação de ativar/desativar */}
            {acaoPendente && itemConfirmacao && (
                <View style={styles.confirmOverlay}>
                    <TouchableOpacity
                        style={styles.confirmBackdrop}
                        activeOpacity={1}
                        onPress={fecharConfirmacao}
                    />

                    <View style={styles.confirmModal}>
                        <View style={styles.confirmHandle} />

                        <View style={styles.confirmIcon}>
                            <CalendarDays
                                size={27}
                                color={
                                    acaoPendente.ativar
                                        ? "#2F6B50"
                                        : "#B54A4A"
                                }
                            />
                        </View>

                        <Text style={styles.confirmTitle}>
                            {acaoPendente.ativar
                                ? "Ativar disponibilidade?"
                                : "Desativar disponibilidade?"}
                        </Text>

                        <Text style={styles.confirmDescription}>
                            A disponibilidade de{" "}
                            <Text style={styles.confirmHighlight}>
                                {diaConfirmacao?.nome ?? "este dia"} (
                                {formatarHorario(itemConfirmacao.hora_inicio)} às{" "}
                                {formatarHorario(itemConfirmacao.hora_fim)})
                            </Text>{" "}
                            {acaoPendente.ativar
                                ? "voltará a gerar horários disponíveis."
                                : "ficará inativa. Você poderá reativá-la quando quiser."}
                        </Text>

                        <View style={styles.confirmActions}>
                            <TouchableOpacity
                                style={styles.confirmCancelButton}
                                onPress={fecharConfirmacao}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.confirmCancelText}>
                                    Cancelar
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.confirmDeleteButton,
                                    acaoPendente.ativar &&
                                        styles.confirmActivateButton,
                                ]}
                                onPress={confirmarAcao}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.confirmDeleteText}>
                                    {acaoPendente.ativar
                                        ? "Ativar"
                                        : "Desativar"}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )}

            {/* Confirmação de desativação de bloqueio */}
            {bloqueioPendente && (
                <View style={styles.confirmOverlay}>
                    <TouchableOpacity
                        style={styles.confirmBackdrop}
                        activeOpacity={1}
                        onPress={fecharConfirmacaoBloqueio}
                    />

                    <View style={styles.confirmModal}>
                        <View style={styles.confirmHandle} />

                        <View style={styles.confirmIcon}>
                            <CalendarOff size={27} color="#B54A4A" />
                        </View>

                        <Text style={styles.confirmTitle}>Desativar bloqueio?</Text>

                        <Text style={styles.confirmDescription}>
                            O bloqueio{" "}
                            <Text style={styles.confirmHighlight}>
                                {bloqueioPendente.motivo} (
                                {formatarData(bloqueioPendente.data)},{" "}
                                {descreverHorarioBloqueio(bloqueioPendente)})
                            </Text>{" "}
                            ficará inativo e o período voltará a ficar disponível para
                            agendamentos. Você poderá reativá-lo quando quiser.
                        </Text>

                        <View style={styles.confirmActions}>
                            <TouchableOpacity
                                style={styles.confirmCancelButton}
                                onPress={fecharConfirmacaoBloqueio}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.confirmCancelText}>Cancelar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.confirmDeleteButton}
                                onPress={confirmarDesativacaoBloqueio}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.confirmDeleteText}>Desativar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )}
        </View>
    );
}