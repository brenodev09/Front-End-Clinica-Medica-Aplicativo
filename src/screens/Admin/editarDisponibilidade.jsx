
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
    UserRound,
    Stethoscope,
    Timer,
    Check,
    Info,
    Save,
    Pencil,
} from "lucide-react-native";

import styles from "../../styles/Admin/editarDisponibilidade";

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

export default function EditarDisponibilidade({ navigation, route }) {
    const parametros = route?.params ?? {};
    const disponibilidade = parametros.disponibilidade ?? {};

    const [diaSelecionado, setDiaSelecionado] = useState(
        converterDiaParaNumero(
            disponibilidade.dia_semana ?? disponibilidade.dia
        )
    );

    const [horaInicio, setHoraInicio] = useState(
        formatarHorario(
            disponibilidade.hora_inicio ?? disponibilidade.inicio,
            "08:00"
        )
    );

    const [horaFim, setHoraFim] = useState(
        formatarHorario(
            disponibilidade.hora_fim ?? disponibilidade.fim,
            "12:00"
        )
    );

    const [duracao, setDuracao] = useState(
        Number(
            disponibilidade.duracao_consulta_minutos ??
                disponibilidade.duracao ??
                30
        )
    );

    const [intervalo, setIntervalo] = useState(
        Number(
            disponibilidade.intervalo_minutos ??
                disponibilidade.intervalo ??
                10
        )
    );

    const nomeMedico = parametros.nome ?? "João da Silva";
    const especialidade = parametros.especialidade ?? "Cardiologia";
    const crm = parametros.crm ?? "123456 / SP";

    const diaAtual = diasSemana.find(
        (dia) => dia.valor === diaSelecionado
    );

    const voltar = () => {
        if (navigation?.canGoBack()) {
            navigation.goBack();
        }
    };

    const salvarAlteracoes = () => {
        const validarHorario = (horario) =>
            /^([01]\d|2[0-3]):[0-5]\d$/.test(horario);

        if (!validarHorario(horaInicio) || !validarHorario(horaFim)) {
            Alert.alert(
                "Horário inválido",
                "Informe os horários no formato HH:MM, como 08:00."
            );
            return;
        }

        const [horaInicial, minutoInicial] = horaInicio
            .split(":")
            .map(Number);

        const [horaFinal, minutoFinal] = horaFim
            .split(":")
            .map(Number);

        const inicioEmMinutos = horaInicial * 60 + minutoInicial;
        const fimEmMinutos = horaFinal * 60 + minutoFinal;

        if (inicioEmMinutos >= fimEmMinutos) {
            Alert.alert(
                "Verifique os horários",
                "O horário final precisa ser posterior ao horário inicial."
            );
            return;
        }

        Alert.alert(
            "Alterações validadas!",
            "A tela está funcionando visualmente, mas as alterações ainda não foram salvas no banco de dados."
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
                            Editar disponibilidade
                        </Text>

                        <Text style={styles.subtitle}>
                            Atualize a rotina de atendimento
                        </Text>
                    </View>
                </View>

                {/* Identificação do médico */}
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
                            <Stethoscope size={14} color="#64748B" />

                            <Text style={styles.doctorSpecialty}>
                                {especialidade}
                            </Text>
                        </View>

                        <Text style={styles.crm}>
                            CRM: {crm}
                        </Text>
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
                            As alterações serão aplicadas à disponibilidade
                            selecionada quando a integração for implementada.
                        </Text>
                    </View>
                </View>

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
                                    onPress={() =>
                                        setDiaSelecionado(dia.valor)
                                    }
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
                                <Clock3 size={18} color="#2563EB" />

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
                                Pausa entre um paciente e outro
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

                {/* Botões */}
                <TouchableOpacity
                    style={styles.saveButton}
                    onPress={salvarAlteracoes}
                    activeOpacity={0.8}
                >
                    <Save size={19} color="#FFFFFF" />

                    <Text style={styles.saveButtonText}>
                        Salvar alterações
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
                        As alterações ainda não são persistidas. A conexão
                        com o banco de dados será implementada posteriormente.
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}
