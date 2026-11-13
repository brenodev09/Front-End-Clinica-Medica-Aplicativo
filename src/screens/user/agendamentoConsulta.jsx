import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StatusBar, ActivityIndicator, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, ArrowRight, CalendarDays, ClipboardCheck, CheckCircle2, Clock3, CircleCheck } from "lucide-react-native";
import { api } from "../../services/api";
import styles from "../../styles/user/agendamentoConsulta.js";
import SelecionarHorarioStep from "../../components/Agendamento/selecionarHorarioStep";
import ConfirmarAgendamentoStep from "../../components/Agendamento/confirmarAgendamentoStep";

const PERIODOS = ["manha", "tarde", "noite"];
const DIAS_SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function gerarDatas() {
  const hoje = new Date();
  hoje.setHours(12, 0, 0, 0);
  return Array.from({ length: 14 }, (_, indice) => {
    const data = new Date(hoje);
    data.setDate(hoje.getDate() + indice);
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    return { id: `${ano}-${mes}-${dia}`, data, dia: data.getDate(), diaSemana: DIAS_SEMANA[data.getDay()], hoje: indice === 0, indice };
  });
}


function formatarDataCompleta(data) {
  if (!(data instanceof Date) || isNaN(data.getTime())) {
    return "Data não disponível";
  }

  return data.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}


export default function AgendamentoConsulta({ navigation, route }) {
  const medicoRecebido = route?.params?.medico;
  const especialidadeRecebida = route?.params?.especialidade;
  const medico = useMemo(() => ({
    id: medicoRecebido?.id ?? null,
    nome: medicoRecebido?.nome ?? medicoRecebido?.usuario?.nome ?? "Médico",
    especialidade: medicoRecebido?.especialidade?.nome ??
      (typeof medicoRecebido?.especialidade === "string" ? medicoRecebido.especialidade : null) ??
      especialidadeRecebida?.nome ?? "Especialidade",
    crm: medicoRecebido?.crm ?? "",
    foto: medicoRecebido?.foto ?? medicoRecebido?.foto_perfil ?? null,
  }), [medicoRecebido, especialidadeRecebida]);

  const datas = useMemo(gerarDatas, []);
  const [etapa, setEtapa] = useState(1);
  const [avisoConfirmacao, setAvisoConfirmacao] = useState("");
  const [confirmando, setConfirmando] = useState(false);
  const [agendamentoCriado, setAgendamentoCriado] = useState(null);
  const envioEmAndamento = useRef(false);
  const [dataSelecionada, setDataSelecionada] = useState(datas[0].id);
  const [indiceInicio, setIndiceInicio] = useState(0);
  const [periodoAtivo, setPeriodoAtivo] = useState("manha");
  const [horarioSelecionado, setHorarioSelecionado] = useState(null);
  const [motivoConsulta, setMotivoConsulta] = useState("");
  const [horarios, setHorarios] = useState([]);
  const [carregandoHorarios, setCarregandoHorarios] = useState(true);
  const [erroHorarios, setErroHorarios] = useState(false);
  const [tentativa, setTentativa] = useState(0);
  const scrollRef = useRef(null);
  const dataAtual = datas.find((item) => item.id === dataSelecionada) ?? datas[0];

  useEffect(() => {
    let ativo = true;
    async function carregarHorarios() {
      setHorarios([]);
      setHorarioSelecionado(null);
      if (!medico.id) {
        setErroHorarios(true);
        setCarregandoHorarios(false);
        return;
      }
      try {
        setCarregandoHorarios(true);
        setErroHorarios(false);
        const { data } = await api.get(`/medicos/${medico.id}/horarios`, {
          params: { data: dataSelecionada },
        });
        if (!ativo) return;
        const disponiveis = Array.isArray(data?.horarios_disponiveis)
          ? data.horarios_disponiveis : [];
        // Mantemos os horários de término para a futura integração com POST /agendamentos.
        const slots = disponiveis.filter((slot) =>
          typeof slot?.inicio === "string" && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(slot.inicio)
        );
        setHorarios(slots);
      } catch (erro) {
        if (ativo) {
          setErroHorarios(true);
          setHorarios([]);
          console.error("Erro ao buscar horários do médico:", erro?.response?.status ?? erro?.message);
        }
      } finally {
        if (ativo) setCarregandoHorarios(false);
      }
    }
    carregarHorarios();
    return () => { ativo = false; };
  }, [medico.id, dataSelecionada, tentativa]);

  const horariosPorPeriodo = useMemo(() => {
    const grupos = { manha: [], tarde: [], noite: [] };
    horarios.forEach((slot) => {
      const horario = slot.inicio.slice(11, 16);
      const hora = Number(horario.slice(0, 2));
      if (hora < 12) grupos.manha.push(horario);
      else if (hora < 18) grupos.tarde.push(horario);
      else grupos.noite.push(horario);
    });
    return grupos;
  }, [horarios]);

  useEffect(() => {
    if (carregandoHorarios || erroHorarios) return;
    if (horariosPorPeriodo[periodoAtivo]?.length > 0) return;
    const primeiro = PERIODOS.find((periodo) => horariosPorPeriodo[periodo].length > 0);
    if (primeiro) setPeriodoAtivo(primeiro);
  }, [horariosPorPeriodo, carregandoHorarios, erroHorarios, periodoAtivo]);

  const horarioValido = !!horarioSelecionado && !carregandoHorarios && !erroHorarios &&
    horarios.some((slot) => slot.inicio.slice(11, 16) === horarioSelecionado);
  const slotSelecionado = horarios.find((slot) => slot.inicio.slice(11, 16) === horarioSelecionado);

  function mudarEtapa(novaEtapa) {
    setAvisoConfirmacao("");
    setEtapa(novaEtapa);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }
  function voltar() {
    if (confirmando || agendamentoCriado) return;
    if (etapa === 2) mudarEtapa(1);
    else navigation?.goBack();
  }
  function selecionarData(item) {
    setDataSelecionada(item.id);
    setHorarioSelecionado(null);
  }
  function selecionarPeriodo(periodo) {
    setPeriodoAtivo(periodo);
    setHorarioSelecionado(null);
  }
  function continuar() {
    if (!horarioValido) return;
    mudarEtapa(2);
  }
  async function confirmar() {
    if (envioEmAndamento.current || confirmando || agendamentoCriado) return;

    if (!horarioValido || !slotSelecionado || !medico.id) {
      setAvisoConfirmacao("Esse horário não está mais disponível. Volte e escolha outro.");
      return;
    }

    envioEmAndamento.current = true;
    setConfirmando(true);
    setAvisoConfirmacao("");

    try {
      const payload = {
        medico_id: medico.id,
        data_hora_inicio: slotSelecionado.inicio,
        motivo_consulta: motivoConsulta.trim() || null,
      };

      // O paciente é identificado pelo token JWT na API.
      const { data } = await api.post("/agendamentos", payload);
      setAgendamentoCriado(data.agendamento);
    } catch (error) {
      const codigo = error?.response?.status;
      const mensagemAPI = error?.response?.data?.erro;

      if (codigo === 409 || codigo === 400) {
        setAvisoConfirmacao(mensagemAPI || "Não foi possível reservar esse horário. Escolha outro.");
        // Mostra o erro e permite escolher novamente. Atualiza as vagas reais.
        setEtapa(1);
        setTentativa((valor) => valor + 1);
      } else if (codigo === 401 || codigo === 403) {
        setAvisoConfirmacao("Sua sessão expirou ou não possui permissão. Entre na sua conta e tente novamente.");
      } else if (codigo === 503) {
        setAvisoConfirmacao(mensagemAPI || "A agenda está ocupada no momento. Tente novamente.");
      } else {
        setAvisoConfirmacao(mensagemAPI || "Não foi possível confirmar. Verifique sua conexão e tente novamente.");
      }
    } finally {
      envioEmAndamento.current = false;
      setConfirmando(false);
    }
  }

  function finalizarFluxo() {
    setAgendamentoCriado(null);
    // Retorna à tela anterior após a confirmação real no servidor.
    navigation?.goBack();
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <StatusBar backgroundColor="#F5F7FC" barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.botaoVoltar} onPress={voltar} disabled={confirmando} activeOpacity={0.7} accessibilityLabel="Voltar">
          <ArrowLeft size={22} color="#1C2A44" />
        </TouchableOpacity>
        <View style={styles.headerCentro}>
          <Text style={styles.headerTitulo}>{etapa === 1 ? "Agendar consulta" : "Confirmar consulta"}</Text>
          <Text style={styles.headerSubtitulo}>{etapa === 1 ? "Escolha a data e o horário" : "Revise os dados do agendamento"}</Text>
        </View>
        <View style={styles.headerIcone}>
          {etapa === 1 ? <CalendarDays size={21} color="#2563EB" /> : <ClipboardCheck size={21} color="#2563EB" />}
        </View>
      </View>

      <View style={styles.etapasContainer}>
        <View style={styles.etapasCabecalho}>
          <Text style={styles.etapasLegenda}>ETAPA {etapa} DE 2</Text>
          <Text style={styles.etapasDescricao}>{etapa === 1 ? "Escolha sua consulta" : "Revise e confirme"}</Text>
        </View>
        <View style={styles.etapasBarras}>
          <View style={styles.etapasBarraAtiva} />
          <View style={etapa === 2 ? styles.etapasBarraAtiva : styles.etapasBarraInativa} />
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {etapa === 1 ? (
          <>
            {!!avisoConfirmacao && (
              <View style={styles.confirmacaoMensagem}>
                <Text style={styles.confirmacaoMensagemTexto}>{avisoConfirmacao}</Text>
              </View>
            )}
            <SelecionarHorarioStep
              medico={medico}
              datas={datas}
              dataSelecionada={dataSelecionada}
              indiceInicio={indiceInicio}
              setIndiceInicio={setIndiceInicio}
              periodoAtivo={periodoAtivo}
              onPeriodoChange={selecionarPeriodo}
              horariosPorPeriodo={horariosPorPeriodo}
              carregandoHorarios={carregandoHorarios}
              erroHorarios={erroHorarios}
              onTentarNovamente={() => setTentativa((t) => t + 1)}
              horarioSelecionado={horarioSelecionado}
              onHorarioChange={setHorarioSelecionado}
              motivoConsulta={motivoConsulta}
              setMotivoConsulta={setMotivoConsulta}
              onSelecionarData={selecionarData}
            />
          </>
        ) : (
          <ConfirmarAgendamentoStep
            medico={medico}
            data={dataAtual.data}
            horario={horarioSelecionado}
            motivoConsulta={motivoConsulta}
            onEditar={() => mudarEtapa(1)}
            avisoConfirmacao={avisoConfirmacao}
            bloqueado={confirmando}
          />
        )}
      </ScrollView>

      <View style={styles.footer}>
        {etapa === 1 ? (
          <>
            <View style={styles.footerInformacoes}>
              <View>
                <Text style={styles.footerLabel}>Horário selecionado</Text>
                <Text style={styles.footerHorario}>{horarioSelecionado || "--:--"}</Text>
              </View>
              {horarioSelecionado && (
                <View style={styles.footerDataBadge}>
                  <CalendarDays size={14} color="#2563EB" />
                  <Text style={styles.footerDataTexto}>{dataAtual.dia}/{String(dataAtual.data.getMonth() + 1).padStart(2, "0")}</Text>
                </View>
              )}
            </View>
            <TouchableOpacity
              style={[styles.botaoContinuar, !horarioValido && styles.botaoContinuarDesativado]}
              disabled={!horarioValido} onPress={continuar} activeOpacity={0.85}
            >
              <Text style={styles.botaoContinuarTexto}>Continuar</Text>
              <ArrowRight size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={styles.confirmacaoFooterResumo}>
              <View style={styles.confirmacaoFooterIcone}><Clock3 size={18} color="#2563EB" /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.footerLabel}>Sua consulta</Text>
                <Text style={styles.confirmacaoFooterData}>{dataAtual.dia}/{String(dataAtual.data.getMonth() + 1).padStart(2, "0")} às {horarioSelecionado}</Text>
              </View>
              <CheckCircle2 size={21} color="#2563EB" />
            </View>
            <TouchableOpacity
              style={[styles.botaoContinuar, confirmando && styles.botaoContinuarDesativado]}
              onPress={confirmar}
              disabled={confirmando}
              activeOpacity={0.85}
            >
              {confirmando ? <ActivityIndicator color="#FFFFFF" /> : <ArrowRight size={20} color="#FFFFFF" />}
              <Text style={styles.botaoContinuarTexto}>
                {confirmando ? "Confirmando..." : "Confirmar agendamento"}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <Modal
        visible={!!agendamentoCriado}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => { }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>

            {/* Ícone de sucesso */}
            <View style={styles.modalIconeContainer}>
              <CheckCircle2
                size={38}
                color="#16A34A"
                strokeWidth={2}
              />
            </View>

            {/* Informações */}
            <Text style={styles.modalTitulo}>
              Consulta agendada!
            </Text>

            <Text style={styles.modalDescricao}>
              Seu agendamento foi registrado com sucesso.
            </Text>

            <View style={styles.modalResumo}>
              <Text style={styles.modalResumoTexto}>
                {medico.nome}
              </Text>

              <Text style={styles.modalResumoData}>
                {formatarDataCompleta(dataAtual.data)}
                {" às "}
                {horarioSelecionado}
              </Text>

              {agendamentoCriado?.id && (
                <Text style={styles.modalProtocolo}>
                  Agendamento #{agendamentoCriado.id}
                </Text>
              )}
            </View>

            {/* Botão */}
            <TouchableOpacity
              style={styles.modalBotao}
              activeOpacity={0.85}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.modalBotaoTexto}>
                Concluir
              </Text>

              <CheckCircle2 size={20} color="#FFFFFF" />
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}
