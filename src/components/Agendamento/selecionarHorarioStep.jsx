import React, { useState } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, TextInput, ActivityIndicator } from "react-native";
import { CalendarDays, Clock3, Stethoscope, Check, ChevronLeft, ChevronRight, Sun, Sunset, Moon, ClipboardPen } from "lucide-react-native";
import styles from "../../styles/user/agendamentoConsulta.js";

const PERIODOS = [
    { id: "manha", nome: "Manhã", Icone: Sun },
    { id: "tarde", nome: "Tarde", Icone: Sunset },
    { id: "noite", nome: "Noite", Icone: Moon },
];

function formatarDataCompleta(data) {
    return new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" }).format(data);
}
function formatarMes(data) {
    const texto = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(data);
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function CardMedico({ medico }) {
    const [erroImagem, setErroImagem] = useState(false);

    return (
        <View style={styles.cardMedico}>
            <View style={styles.decoracaoCard} />

            <View style={styles.cardMedicoConteudo}>
                <View style={styles.informacoesMedico}>
                    <View style={styles.tagEspecialidade}>
                        <Stethoscope size={12} color="#FFFFFF" />
                        <Text style={styles.tagEspecialidadeTexto}>
                            {medico.especialidade}
                        </Text>
                    </View>

                    <Text style={styles.nomeMedico} numberOfLines={3}>
                        {medico.nome}
                    </Text>

                    {!!medico.crm && (
                        <View style={styles.crmContainer}>
                            <Check size={14} color="#BFDBFE" />
                            <Text style={styles.crmTexto}>
                                CRM {medico.crm}
                            </Text>
                        </View>
                    )}

                    <View style={styles.tagAgendamento}>
                        <CalendarDays size={13} color="#FFFFFF" />
                        <Text style={styles.tagAgendamentoTexto}>
                            Agendamento de consulta
                        </Text>
                    </View>
                </View>

                <View style={styles.fotoContainer}>
                    {medico.foto && !erroImagem ? (
                        <Image
                            source={{ uri: medico.foto }}
                            style={styles.fotoMedico}
                            resizeMode="cover"
                            onError={() => setErroImagem(true)}
                        />
                    ) : (
                        <View style={styles.fotoFallback}>
                            <Stethoscope size={37} color="#2563EB" />
                        </View>
                    )}
                </View>
            </View>
        </View>
    );
}

function SeletorDatas({
    datas,
    dataSelecionada,
    onSelecionar,
    onAnterior,
    onProximo,
    indiceInicio,
}) {
    const datasVisiveis = datas.slice(
        indiceInicio,
        indiceInicio + 7
    );
    const temProximaPagina = indiceInicio + 7 < datas.length;

    return (
        <View style={styles.secao}>
            <View style={styles.tituloSecaoRow}>
                <View style={styles.tituloSecaoEsquerda}>
                    <View style={styles.iconeTitulo}>
                        <CalendarDays size={19} color="#2563EB" />
                    </View>

                    <Text style={styles.tituloSecao}>
                        Escolha a data
                    </Text>
                </View>
            </View>

            <View style={styles.calendarioContainer}>
                <View style={styles.mesCabecalho}>
                    <View>
                        <Text style={styles.mesTitulo}>
                            {formatarMes(datasVisiveis[0].data)}
                        </Text>
                        <Text style={styles.mesSubtitulo}>
                            Selecione o melhor dia
                        </Text>
                    </View>

                    <View style={styles.mesNavegacao}>
                        <TouchableOpacity
                            style={[
                                styles.botaoMes,
                                indiceInicio === 0 && styles.botaoMesDesativado,
                            ]}
                            onPress={onAnterior}
                            disabled={indiceInicio === 0}
                            activeOpacity={0.7}
                        >
                            <ChevronLeft
                                size={19}
                                color={indiceInicio === 0 ? "#C3CBD7" : "#24334D"}
                            />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.botaoMes,
                                !temProximaPagina && styles.botaoMesDesativado,
                            ]}
                            onPress={onProximo}
                            disabled={!temProximaPagina}
                            activeOpacity={0.7}
                        >
                            <ChevronRight
                                size={19}
                                color={!temProximaPagina ? "#C3CBD7" : "#24334D"}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.listaDatas}
                >
                    {datasVisiveis.map((item) => {
                        const selecionado = dataSelecionada === item.id;

                        return (
                            <TouchableOpacity
                                key={item.id}
                                style={[
                                    styles.cardData,
                                    selecionado && styles.cardDataSelecionada,
                                ]}
                                onPress={() => onSelecionar(item)}
                                activeOpacity={0.8}
                            >
                                <Text
                                    style={[
                                        styles.diaSemana,
                                        selecionado && styles.textoDataSelecionada,
                                    ]}
                                >
                                    {item.diaSemana}
                                </Text>

                                <Text
                                    style={[
                                        styles.numeroDia,
                                        selecionado && styles.textoDataSelecionada,
                                    ]}
                                >
                                    {item.dia}
                                </Text>

                                <View
                                    style={[
                                        styles.indicadorData,
                                        selecionado && styles.indicadorDataSelecionada,
                                    ]}
                                />
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>
        </View>
    );
}

function SeletorHorarios({
    periodoAtivo,
    onPeriodoChange,
    horariosPorPeriodo,
    carregando,
    erro,
    onTentarNovamente,
    horarioSelecionado,
    onHorarioChange,
}) {
    const horarios = horariosPorPeriodo[periodoAtivo];

    const totalDoDia = PERIODOS.reduce(
        (total, periodo) => total + horariosPorPeriodo[periodo.id].length,
        0
    );

    const estiloMensagem = {
        textAlign: "center",
        color: "#8795AC",
        fontSize: 14,
        lineHeight: 20,
        marginVertical: 24,
    };

    return (
        <View style={styles.secao}>
            <View style={styles.tituloSecaoRow}>
                <View style={styles.tituloSecaoEsquerda}>
                    <View style={styles.iconeTitulo}>
                        <Clock3 size={19} color="#2563EB" />
                    </View>

                    <Text style={styles.tituloSecao}>
                        Escolha o horário
                    </Text>
                </View>
            </View>

            <View style={styles.horariosContainer}>
                <Text style={styles.horariosDescricao}>
                    Qual período você prefere?
                </Text>

                <View style={styles.periodosContainer}>
                    {PERIODOS.map(({ id, nome, Icone }) => {
                        const ativo = periodoAtivo === id;

                        return (
                            <TouchableOpacity
                                key={id}
                                style={[
                                    styles.periodoBotao,
                                    ativo && styles.periodoBotaoAtivo,
                                ]}
                                onPress={() => onPeriodoChange(id)}
                                activeOpacity={0.8}
                            >
                                <Icone
                                    size={17}
                                    color={ativo ? "#2563EB" : "#8A98AD"}
                                />

                                <Text
                                    style={[
                                        styles.periodoTexto,
                                        ativo && styles.periodoTextoAtivo,
                                    ]}
                                >
                                    {nome}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <View style={styles.horariosCabecalho}>
                    <Text style={styles.horariosTitulo}>
                        Horários
                    </Text>

                    {!carregando && !erro && (
                        <Text style={styles.horariosQuantidade}>
                            {horarios.length}{" "}
                            {horarios.length === 1 ? "livre" : "livres"}
                        </Text>
                    )}
                </View>

                {carregando ? (
                    <ActivityIndicator
                        color="#2563EB"
                        style={{ marginVertical: 32 }}
                    />
                ) : erro ? (
                    <View>
                        <Text style={estiloMensagem}>
                            Não foi possível carregar os horários.
                        </Text>

                        <TouchableOpacity
                            onPress={onTentarNovamente}
                            activeOpacity={0.8}
                            style={{ alignSelf: "center", marginBottom: 16 }}
                        >
                            <Text
                                style={{
                                    color: "#2563EB",
                                    fontWeight: "700",
                                    fontSize: 14,
                                }}
                            >
                                Tentar novamente
                            </Text>
                        </TouchableOpacity>
                    </View>
                ) : totalDoDia === 0 ? (
                    <Text style={estiloMensagem}>
                        Não há horários disponíveis nesta data.
                        Escolha outro dia.
                    </Text>
                ) : horarios.length === 0 ? (
                    <Text style={estiloMensagem}>
                        Sem horários livres neste período.
                        Experimente outro período.
                    </Text>
                ) : (
                    <View style={styles.gridHorarios}>
                        {horarios.map((horario) => {
                            const selecionado = horarioSelecionado === horario;

                            return (
                                <TouchableOpacity
                                    key={horario}
                                    onPress={() => onHorarioChange(horario)}
                                    activeOpacity={0.8}
                                    style={[
                                        styles.botaoHorario,
                                        selecionado && styles.horarioSelecionado,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.horarioTexto,
                                            selecionado && styles.horarioTextoSelecionado,
                                        ]}
                                    >
                                        {horario}
                                    </Text>

                                    {selecionado && (
                                        <Check size={13} color="#FFFFFF" />
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                )}

                <View style={styles.legendaContainer}>
                    <View style={styles.legendaItem}>
                        <View style={styles.legendaLivre} />
                        <Text style={styles.legendaTexto}>Livre</Text>
                    </View>

                    <View style={styles.legendaItem}>
                        <View style={styles.legendaSelecionado} />
                        <Text style={styles.legendaTexto}>Selecionado</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}


export default function SelecionarHorarioStep({
    medico, datas, dataSelecionada, indiceInicio, setIndiceInicio,
    periodoAtivo, onPeriodoChange, horariosPorPeriodo,
    carregandoHorarios, erroHorarios, onTentarNovamente,
    horarioSelecionado, onHorarioChange,
    motivoConsulta, setMotivoConsulta, onSelecionarData,
}) {
    const dataAtual = datas.find((item) => item.id === dataSelecionada);
    return (
        <>
            {/* MÉDICO */}
            <CardMedico medico={medico} />

            {/* DATA */}
            <SeletorDatas
                datas={datas}
                dataSelecionada={dataSelecionada}
                indiceInicio={indiceInicio}
                onSelecionar={onSelecionarData}
                onAnterior={() => setIndiceInicio(indiceInicio - 7)}
                onProximo={() => setIndiceInicio(indiceInicio + 7)}
            />

            {/* HORÁRIOS */}
            <SeletorHorarios
                periodoAtivo={periodoAtivo}
                onPeriodoChange={onPeriodoChange}
                horariosPorPeriodo={horariosPorPeriodo}
                carregando={carregandoHorarios}
                erro={erroHorarios}
                onTentarNovamente={onTentarNovamente}
                horarioSelecionado={horarioSelecionado}
                onHorarioChange={onHorarioChange}
            />

            {/* MOTIVO DA CONSULTA */}
            <View style={styles.secao}>
                <View style={styles.tituloSecaoRow}>
                    <View style={styles.tituloSecaoEsquerda}>
                        <View style={styles.iconeTitulo}>
                            <ClipboardPen size={19} color="#2563EB" />
                        </View>

                        <Text style={styles.tituloSecao}>
                            Motivo da consulta
                        </Text>
                    </View>

                    <View style={styles.tagOpcional}>
                        <Text style={styles.tagOpcionalTexto}>
                            Opcional
                        </Text>
                    </View>
                </View>

                <View style={styles.motivoContainer}>
                    <Text style={styles.motivoDescricao}>
                        Conte brevemente o motivo do seu agendamento
                        para ajudar o médico a se preparar.
                    </Text>

                    <TextInput
                        style={styles.motivoInput}
                        placeholder="Ex.: Consulta de rotina, avaliação de exames ou acompanhamento médico..."
                        placeholderTextColor="#9AA8BC"
                        value={motivoConsulta}
                        onChangeText={setMotivoConsulta}
                        multiline
                        numberOfLines={4}
                        maxLength={500}
                        textAlignVertical="top"
                        accessibilityLabel="Motivo da consulta"
                    />

                    <View style={styles.motivoRodape}>
                        <Text style={styles.motivoDica}>
                            Evite informar dados sensíveis desnecessários.
                        </Text>

                        <Text style={styles.motivoContador}>
                            {motivoConsulta.length}/500
                        </Text>
                    </View>
                </View>
            </View>

            {/* RESUMO */}
            <View style={styles.resumoContainer}>
                <View style={styles.resumoCabecalho}>
                    <View style={styles.resumoIcone}>
                        <CalendarDays size={18} color="#2563EB" />
                    </View>

                    <Text style={styles.resumoTitulo}>
                        Resumo da sua escolha
                    </Text>
                </View>

                <Text style={styles.resumoData}>
                    {formatarDataCompleta(dataAtual?.data ?? new Date())}
                </Text>

                <View style={styles.resumoHorarioRow}>
                    <Clock3 size={16} color="#8795AC" />

                    <Text style={styles.resumoHorario}>
                        {horarioSelecionado
                            ? `Às ${horarioSelecionado}`
                            : "Selecione um horário"}
                    </Text>
                </View>
            </View>
        </>
    );
}
