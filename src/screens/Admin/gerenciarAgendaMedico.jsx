
import { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Alert,
} from "react-native";

import {
    ArrowLeft,
    CalendarDays,
    Clock3,
    Plus,
    UserRound,
    Stethoscope,
    Pencil,
    MoreVertical,
    CalendarX,
    ChevronRight,
    CircleCheck,
    CalendarClock,
    Timer,
} from "lucide-react-native";

import styles from "../../styles/Admin/gerenciarAgendaMedico";

const disponibilidadesIniciais = [
    {
        id: 1,
        dia: "Segunda-feira",
        abreviacao: "SEG",
        inicio: "08:00",
        fim: "12:00",
        duracao: 30,
        intervalo: 10,
        ativo: true,
    },
    {
        id: 2,
        dia: "Quarta-feira",
        abreviacao: "QUA",
        inicio: "13:00",
        fim: "18:00",
        duracao: 30,
        intervalo: 10,
        ativo: true,
    },
    {
        id: 3,
        dia: "Sexta-feira",
        abreviacao: "SEX",
        inicio: "08:00",
        fim: "12:00",
        duracao: 30,
        intervalo: 10,
        ativo: false,
    },
];

export default function GerenciarAgendaMedico({
    navigation,
    route,
}) {
    const medico = route?.params ?? {};

    const [disponibilidades, setDisponibilidades] = useState(
        disponibilidadesIniciais
    );

    const [filtro, setFiltro] = useState("todas");

    const nomeMedico = medico.nome ?? "João da Silva";
    const especialidade = medico.especialidade ?? "Cardiologia";
    const crm = medico.crm ?? "123456 / SP";

    const disponibilidadesFiltradas = disponibilidades.filter((item) => {
        if (filtro === "ativas") return item.ativo;
        if (filtro === "inativas") return !item.ativo;
        return true;
    });

    const [modalDesativarVisivel, setModalDesativarVisivel] = useState(false);
    const [disponibilidadeSelecionada, setDisponibilidadeSelecionada] =
        useState(null);

    const abrirModalDesativar = (item) => {
        setDisponibilidadeSelecionada(item);
        setModalDesativarVisivel(true);
    };

    const fecharModalDesativar = () => {
        setModalDesativarVisivel(false);
        setDisponibilidadeSelecionada(null);
    };

    const confirmarDesativacao = () => {
        if (!disponibilidadeSelecionada) return;

        // Mantém a função existente de desativação.
        alternarStatus(disponibilidadeSelecionada.id);

        fecharModalDesativar();
    };

    const alternarStatus = (id) => {
        setDisponibilidades((atuais) =>
            atuais.map((item) =>
                item.id === id
                    ? { ...item, ativo: !item.ativo }
                    : item
            )
        );
    };

    const abrirCadastro = () => {
        navigation.navigate("CadastrarDisponibilidade", {
            medicoId: medico.medicoId ?? medico.id,
            nome: nomeMedico,
            especialidade,
            crm,
        });
    };

    const editarDisponibilidade = (item) => {
        navigation.navigate("EditarDisponibilidade", {
            disponibilidadeId: item.id,
            disponibilidade: item,
            medicoId: medico.medicoId ?? medico.id,
            nome: nomeMedico,
            especialidade,
            crm,
        });
    };

    const abrirBloqueios = () => {
        Alert.alert(
            "Bloqueios de agenda",
            "Esta funcionalidade será implementada posteriormente."
        );
    };

    const voltar = () => {
        if (navigation?.canGoBack()) {
            navigation.goBack();
        }
    };

    const quantidadeAtivas = disponibilidades.filter(
        (item) => item.ativo
    ).length;

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor="#F8FAFC"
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
                    >
                        <ArrowLeft size={22} color="#1E293B" />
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
                    <View style={styles.doctorAvatar}>
                        <UserRound size={28} color="#2563EB" />
                    </View>

                    <View style={styles.doctorInfo}>
                        <Text style={styles.doctorName}>
                            {nomeMedico}
                        </Text>

                        <View style={styles.specialtyRow}>
                            <Stethoscope
                                size={14}
                                color="#64748B"
                            />

                            <Text style={styles.doctorSpecialty}>
                                {especialidade}
                            </Text>
                        </View>

                        <Text style={styles.crm}>CRM: {crm}</Text>
                    </View>

                    <View style={styles.doctorBadge}>
                        <CircleCheck size={15} color="#15803D" />

                        <Text style={styles.doctorBadgeText}>
                            Médico
                        </Text>
                    </View>
                </View>

                {/* Indicadores */}
                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <View style={styles.statIconBlue}>
                            <CalendarDays
                                size={19}
                                color="#2563EB"
                            />
                        </View>

                        <Text style={styles.statNumber}>
                            {disponibilidades.length}
                        </Text>

                        <Text style={styles.statLabel}>
                            Cadastradas
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <View style={styles.statIconGreen}>
                            <CircleCheck
                                size={19}
                                color="#16A34A"
                            />
                        </View>

                        <Text style={styles.statNumber}>
                            {quantidadeAtivas}
                        </Text>

                        <Text style={styles.statLabel}>
                            Ativas
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <View style={styles.statIconGray}>
                            <Clock3
                                size={19}
                                color="#64748B"
                            />
                        </View>

                        <Text style={styles.statNumber}>
                            {disponibilidades.length - quantidadeAtivas}
                        </Text>

                        <Text style={styles.statLabel}>
                            Inativas
                        </Text>
                    </View>
                </View>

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
                    {[
                        { label: "Todas", value: "todas" },
                        { label: "Ativas", value: "ativas" },
                        { label: "Inativas", value: "inativas" },
                    ].map((item) => {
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

                {/* Lista de disponibilidades */}
                {disponibilidadesFiltradas.length > 0 ? (
                    disponibilidadesFiltradas.map((item) => (
                        <View
                            key={item.id}
                            style={styles.availabilityCard}
                        >
                            <View style={styles.availabilityTop}>
                                <View style={styles.dayContainer}>
                                    <View
                                        style={[
                                            styles.dayBadge,
                                            !item.ativo &&
                                            styles.dayBadgeInactive,
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.dayBadgeText,
                                                !item.ativo &&
                                                styles.dayBadgeTextInactive,
                                            ]}
                                        >
                                            {item.abreviacao}
                                        </Text>
                                    </View>

                                    <View style={styles.dayInfo}>
                                        <Text style={styles.dayName}>
                                            {item.dia}
                                        </Text>

                                        <View
                                            style={[
                                                styles.statusBadge,
                                                item.ativo
                                                    ? styles.statusActive
                                                    : styles.statusInactive,
                                            ]}
                                        >
                                            <View
                                                style={[
                                                    styles.statusDot,
                                                    item.ativo
                                                        ? styles.statusDotActive
                                                        : styles.statusDotInactive,
                                                ]}
                                            />

                                            <Text
                                                style={[
                                                    styles.statusText,
                                                    item.ativo
                                                        ? styles.statusTextActive
                                                        : styles.statusTextInactive,
                                                ]}
                                            >
                                                {item.ativo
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
                                    activeOpacity={0.7}
                                >
                                    <MoreVertical
                                        size={21}
                                        color="#64748B"
                                    />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.cardDivider} />

                            <View style={styles.timeRow}>
                                <View style={styles.timeIcon}>
                                    <Clock3
                                        size={17}
                                        color="#2563EB"
                                    />
                                </View>

                                <View style={styles.timeInfo}>
                                    <Text style={styles.timeLabel}>
                                        Horário de atendimento
                                    </Text>

                                    <Text style={styles.timeValue}>
                                        {item.inicio} às {item.fim}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.detailsRow}>
                                <View style={styles.detailItem}>
                                    <Timer
                                        size={16}
                                        color="#64748B"
                                    />

                                    <Text style={styles.detailText}>
                                        Consulta: {item.duracao} min
                                    </Text>
                                </View>

                                <View style={styles.detailItem}>
                                    <Clock3
                                        size={16}
                                        color="#64748B"
                                    />

                                    <Text style={styles.detailText}>
                                        Intervalo: {item.intervalo} min
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.cardActions}>
                                <TouchableOpacity
                                    style={styles.editButton}
                                    onPress={() =>
                                        editarDisponibilidade(item)
                                    }
                                    activeOpacity={0.7}
                                >
                                    <Pencil
                                        size={16}
                                        color="#2563EB"
                                    />

                                    <Text style={styles.editButtonText}>
                                        Editar
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[
                                        styles.statusActionButton,
                                        item.ativo
                                            ? styles.deactivateButton
                                            : styles.activateButton,
                                    ]}
                                    onPress={() => {
                                        if (item.ativo) {
                                            abrirModalDesativar(item);
                                        } else {
                                            Alert.alert(
                                                "Ativar disponibilidade?",
                                                "Esta regra voltará a gerar horários disponíveis.",
                                                [
                                                    {
                                                        text: "Cancelar",
                                                        style: "cancel",
                                                    },
                                                    {
                                                        text: "Ativar",
                                                        onPress: () => alternarStatus(item.id),
                                                    },
                                                ]
                                            );
                                        }
                                    }}
                                    activeOpacity={0.7}
                                >
                                    <Text
                                        style={[
                                            styles.statusActionText,
                                            item.ativo
                                                ? styles.deactivateText
                                                : styles.activateText,
                                        ]}
                                    >
                                        {item.ativo ? "Desativar" : "Ativar"}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <CalendarDays
                            size={35}
                            color="#94A3B8"
                        />

                        <Text style={styles.emptyTitle}>
                            Nenhuma disponibilidade encontrada
                        </Text>

                        <Text style={styles.emptyDescription}>
                            Não há regras para o filtro selecionado.
                        </Text>
                    </View>
                )}

                {/* Bloqueios */}
                <TouchableOpacity
                    style={styles.blockCard}
                    onPress={abrirBloqueios}
                    activeOpacity={0.8}
                >
                    <View style={styles.blockIcon}>
                        <CalendarX size={23} color="#2563EB" />
                    </View>

                    <View style={styles.blockInfo}>
                        <Text style={styles.blockTitle}>
                            Bloqueios de agenda
                        </Text>

                        <Text style={styles.blockDescription}>
                            Férias, ausências e horários indisponíveis
                        </Text>
                    </View>

                    <ChevronRight
                        size={22}
                        color="#64748B"
                    />
                </TouchableOpacity>

                <View style={styles.footerNote}>
                    <CalendarClock
                        size={16}
                        color="#64748B"
                    />

                    <Text style={styles.footerNoteText}>
                        As disponibilidades definem a rotina semanal
                        de atendimento do profissional.
                    </Text>
                </View>
            </ScrollView>


            {modalDesativarVisivel && disponibilidadeSelecionada && (
                <View style={styles.confirmOverlay}>
                    <TouchableOpacity
                        style={styles.confirmBackdrop}
                        activeOpacity={1}
                        onPress={fecharModalDesativar}
                    />

                    <View style={styles.confirmModal}>
                        <View style={styles.confirmHandle} />

                        <View style={styles.confirmIcon}>
                            <CalendarDays size={27} color="#DC2626" />
                        </View>

                        <Text style={styles.confirmTitle}>
                            Desativar disponibilidade?
                        </Text>

                        <Text style={styles.confirmDescription}>
                            A disponibilidade de{" "}
                            <Text style={styles.confirmHighlight}>
                                {disponibilidadeSelecionada.dia ??
                                    disponibilidadeSelecionada.dia_semana}
                            </Text>{" "}
                            ficará inativa. Você poderá reativá-la quando quiser.
                        </Text>

                        <View style={styles.confirmActions}>
                            <TouchableOpacity
                                style={styles.confirmCancelButton}
                                onPress={fecharModalDesativar}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.confirmCancelText}>
                                    Cancelar
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.confirmDeleteButton}
                                onPress={confirmarDesativacao}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.confirmDeleteText}>
                                    Desativar
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            )}

        </View>
    );
}
