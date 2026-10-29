
import { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    TextInput,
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
    Timer,
    Check,
    Info,
    Save,
} from "lucide-react-native";

import styles from "../../styles/Admin/cadastrarDisponibilidade";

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

export default function CadastrarDisponibilidade({
    navigation,
    route,
}) {
    const medico = route?.params ?? {};

    const [diasSelecionados, setDiasSelecionados] = useState([]);
    const [horaInicio, setHoraInicio] = useState("08:00");
    const [horaFim, setHoraFim] = useState("12:00");
    const [duracao, setDuracao] = useState(30);
    const [intervalo, setIntervalo] = useState(10);

    const nomeMedico = medico.nome ?? "João da Silva";
    const especialidade = medico.especialidade ?? "Cardiologia";
    const crm = medico.crm ?? "123456 / SP";

    const alternarDia = (valor) => {
        setDiasSelecionados((atuais) =>
            atuais.includes(valor)
                ? atuais.filter((dia) => dia !== valor)
                : [...atuais, valor]
        );
    };

    const converterMinutos = (horario) => {
        if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(horario)) {
            return null;
        }

        const [horas, minutos] = horario.split(":").map(Number);

        return horas * 60 + minutos;
    };

    const diasSelecionadosTexto = diasSemana
        .filter((dia) => diasSelecionados.includes(dia.valor))
        .map((dia) => dia.nome);

    const resumoDias = () => {
        if (diasSelecionadosTexto.length === 0) {
            return "Nenhum dia selecionado";
        }

        if (diasSelecionadosTexto.length === 7) {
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

    const salvarDisponibilidade = () => {
        const inicio = converterMinutos(horaInicio);
        const fim = converterMinutos(horaFim);

        if (diasSelecionados.length === 0) {
            Alert.alert(
                "Selecione os dias",
                "Escolha pelo menos um dia da semana para o atendimento."
            );
            return;
        }

        if (inicio === null || fim === null) {
            Alert.alert(
                "Horário inválido",
                "Informe os horários no formato HH:MM, por exemplo, 08:00."
            );
            return;
        }

        if (inicio >= fim) {
            Alert.alert(
                "Verifique os horários",
                "O horário final precisa ser posterior ao horário inicial."
            );
            return;
        }

        Alert.alert(
            "Configuração validada!",
            "A interface está funcionando, mas o cadastro ainda não está conectado à API."
        );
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
                        activeOpacity={0.7}
                    >
                        <ArrowLeft size={22} color="#1E293B" />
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
                    <View style={styles.doctorAvatar}>
                        <UserRound size={25} color="#2563EB" />
                    </View>

                    <View style={styles.doctorInfo}>
                        <Text style={styles.fieldLabel}>
                            MÉDICO RESPONSÁVEL
                        </Text>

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

                        <Text style={styles.crm}>
                            CRM: {crm}
                        </Text>
                    </View>
                </View>

                {/* Etapas */}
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

                {/* Dias da semana */}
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
                        <Info size={15} color="#64748B" />

                        <Text style={styles.selectionHintText}>
                            Você pode selecionar mais de um dia.
                        </Text>
                    </View>
                </View>

                {/* Horários */}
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
                                <Clock3
                                    size={18}
                                    color="#2563EB"
                                />

                                <TextInput
                                    style={styles.timeInput}
                                    value={horaInicio}
                                    onChangeText={setHoraInicio}
                                    placeholder="08:00"
                                    placeholderTextColor="#94A3B8"
                                    keyboardType="numbers-and-punctuation"
                                    maxLength={5}
                                    selectTextOnFocus
                                    accessibilityLabel="Horário inicial"
                                />
                            </View>
                        </View>

                        <View style={styles.timeField}>
                            <Text style={styles.inputLabel}>
                                Fim do atendimento
                            </Text>

                            <View style={styles.timeInputContainer}>
                                <Clock3
                                    size={18}
                                    color="#2563EB"
                                />

                                <TextInput
                                    style={styles.timeInput}
                                    value={horaFim}
                                    onChangeText={setHoraFim}
                                    placeholder="12:00"
                                    placeholderTextColor="#94A3B8"
                                    keyboardType="numbers-and-punctuation"
                                    maxLength={5}
                                    selectTextOnFocus
                                    accessibilityLabel="Horário final"
                                />
                            </View>
                        </View>
                    </View>

                    <Text style={styles.inputHelper}>
                        Utilize o formato de 24 horas, como 08:00 ou 17:30.
                    </Text>
                </View>

                {/* Configuração das consultas */}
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
                                    onPress={() => setDuracao(minutos)}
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
                                    onPress={() => setIntervalo(minutos)}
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
                                color="#2563EB"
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

                {/* Ações */}
                <TouchableOpacity
                    style={styles.saveButton}
                    onPress={salvarDisponibilidade}
                    activeOpacity={0.8}
                >
                    <Save size={19} color="#FFFFFF" />

                    <Text style={styles.saveButtonText}>
                        Salvar disponibilidade
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={voltar}
                    activeOpacity={0.7}
                >
                    <Text style={styles.cancelButtonText}>
                        Cancelar
                    </Text>
                </TouchableOpacity>

                <View style={styles.footerNote}>
                    <Info size={15} color="#64748B" />

                    <Text style={styles.footerNoteText}>
                        Esta configuração define a rotina semanal de
                        atendimento do médico. O cadastro será conectado
                        ao sistema posteriormente.
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}
