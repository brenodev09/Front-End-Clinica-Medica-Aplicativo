import AvatarMedicoPaciente from "../../components/AvatarMedicoPaciente";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Stethoscope,
  FileText,
  ChevronLeft,
  ChevronRight,
  Check,
  CheckCircle2,
  ArrowRight,
  X,
  ShieldCheck,
  Info,
  CalendarClock,
} from "lucide-react-native";
import styles from "../../styles/user/editarConsulta";
import { api } from "../../services/api";

const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];
const DIAS = ["D", "S", "T", "Q", "Q", "S", "S"];
const HORARIO_ATUAL = "atual";
const FORMATO_SLOT = /^\d{4}-\d{2}-\d{2} (?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/;

const doisDigitos = (n) => String(n).padStart(2, "0");
const paraChave = (ano, mes, dia) => `${ano}-${doisDigitos(mes + 1)}-${doisDigitos(dia)}`;
const extrairData = (valor) => {
  const resultado = String(valor || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  return resultado ? { ano: +resultado[1], mes: +resultado[2] - 1, dia: +resultado[3] } : null;
};
const formatarData = (valor) => {
  const partes = extrairData(valor);
  if (!partes) return "Data não informada";
  return `${doisDigitos(partes.dia)} de ${MESES[partes.mes].toLowerCase()} de ${partes.ano}`;
};
const getHoje = () => {
  const hoje = new Date();
  return paraChave(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
};
const instanteDoSlot = (inicio) => Date.parse(inicio.replace(" ", "T"));
const formatarHorario = (hora) => hora.slice(6) === "00" ? hora.slice(0, 5) : hora;

function MesCalendario({ ano, mes, selecionada, dataOriginal, onSelecionar }) {
  const primeiroDia = new Date(ano, mes, 1).getDay();
  const totalDias = new Date(ano, mes + 1, 0).getDate();
  const dias = Array.from({ length: Math.ceil((primeiroDia + totalDias) / 7) * 7 }, (_, i) => {
    const dia = i - primeiroDia + 1;
    return dia >= 1 && dia <= totalDias ? dia : null;
  });
  const hoje = getHoje();

  return (
    <View style={styles.calendarioCard}>
      <View style={styles.calendarioLegenda}>
        <View style={styles.legendaItem}><View style={[styles.legendaPonto, { backgroundColor: "#2B5443" }]} /><Text style={styles.legendaTexto}>Selecionado</Text></View>
        <View style={styles.legendaItem}><View style={[styles.legendaPonto, { backgroundColor: "#C9D4CC" }]} /><Text style={styles.legendaTexto}>Data passada</Text></View>
      </View>
      <View style={styles.calendarioGrade}>
        {DIAS.map((dia, i) => (
          <View key={`cab-${i}`} style={styles.calendarioCelula}><Text style={styles.diaSemana}>{dia}</Text></View>
        ))}
        {dias.map((dia, i) => {
          if (!dia) return <View key={`vazio-${i}`} style={styles.calendarioCelula} />;
          const chave = paraChave(ano, mes, dia);
          const indisponivel = chave < hoje;
          const ativo = chave === selecionada;
          const original = chave === dataOriginal;
          return (
            <View key={chave} style={styles.calendarioCelula}>
              <TouchableOpacity
                disabled={indisponivel}
                accessibilityRole="button"
                accessibilityLabel={`${dia} de ${MESES[mes]} de ${ano}${indisponivel ? ", indisponível" : ""}`}
                accessibilityState={{ selected: ativo, disabled: indisponivel }}
                onPress={() => onSelecionar(chave)}
                style={[styles.diaBotao, ativo && styles.diaSelecionado, original && !ativo && styles.diaOriginal]}
              >
                <Text style={[styles.diaTexto, indisponivel && styles.diaTextoIndisponivel, ativo && styles.diaTextoSelecionado]}>{dia}</Text>
                {original && <View style={[styles.diaMarcaOriginal, ativo && { backgroundColor: "#FFFFFF" }]} />}
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
      <Text style={styles.calendarioNota}>Selecione um dia para consultar os horários disponíveis do médico.</Text>
    </View>
  );
}

function Comparacao({ antigo, novo, horarioAntigo, horarioNovo, motivoAntigo, motivoNovo, exibirMotivo }) {
  const alterouData = antigo !== novo;
  const alterouHorario = horarioAntigo !== horarioNovo;
  const alterouMotivo = exibirMotivo && motivoAntigo.trim() !== motivoNovo.trim();
  return (
    <View style={styles.comparacao}>
      <View style={styles.comparacaoColuna}>
        <Text style={styles.comparacaoRotulo}>ATUAL</Text>
        <Text style={styles.comparacaoData}>{formatarData(antigo)}</Text>
        <Text style={styles.comparacaoHora}>{horarioAntigo || "--:--"} h</Text>
        {exibirMotivo && <Text style={styles.comparacaoMotivo} numberOfLines={2}>Motivo: {motivoAntigo || "Não informado"}</Text>}
      </View>
      <View style={styles.comparacaoSeta}><ArrowRight size={17} color="#2B5443" /></View>
      <View style={[styles.comparacaoColuna, styles.comparacaoColunaNova]}>
        <Text style={[styles.comparacaoRotulo, { color: "#2B5443" }]}>NOVO</Text>
        <Text style={styles.comparacaoData}>{formatarData(novo)}</Text>
        <Text style={styles.comparacaoHora}>{horarioNovo || "--:--"} h</Text>
        {exibirMotivo && <Text style={styles.comparacaoMotivo} numberOfLines={2}>Motivo: {motivoNovo || "Não informado"}</Text>}
      </View>
      {horarioNovo && !alterouData && !alterouHorario && !alterouMotivo && <Text style={styles.semAlteracoes}>Nenhuma alteração identificada.</Text>}
    </View>
  );
}

export default function EditarConsulta({ navigation, route }) {
  const consulta = route?.params?.consulta ?? {};
  const reagendamento = consulta.status === "agendado";
  const podeAlterar = Boolean(consulta.id && consulta.medicoId &&
    (reagendamento || consulta.status === "pendente") && consulta.inicio > Date.now());
  const dataOriginal = consulta.data ?? "";
  const segundosOriginais = new Date(consulta.inicio).getSeconds();
  const horarioOriginal = segundosOriginais ? `${consulta.horario}:${doisDigitos(segundosOriginais)}` : consulta.horario;
  const motivoOriginal = consulta.motivo ?? "";
  const [dataSelecionada, setDataSelecionada] = useState(dataOriginal);
  const [horarioSelecionado, setHorarioSelecionado] = useState(reagendamento ? "" : HORARIO_ATUAL);
  const [motivo, setMotivo] = useState(reagendamento ? "" : motivoOriginal);
  const [disponibilidade, setDisponibilidade] = useState(null);
  const [tentativa, setTentativa] = useState(0);
  const [erroEnvio, setErroEnvio] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const envioEmAndamento = useRef(false);

  useEffect(() => {
    if (!podeAlterar || !dataSelecionada) return;
    let ativo = true;

    async function carregarHorarios() {
      try {
        const { data } = await api.get(`/medicos/${consulta.medicoId}/horarios`, { params: { data: dataSelecionada } });
        if (!Array.isArray(data?.horarios_disponiveis)) throw new Error("Resposta inesperada do servidor.");
        const horarios = data.horarios_disponiveis.map((slot) => slot?.inicio).filter((inicio) =>
          typeof inicio === "string" && FORMATO_SLOT.test(inicio) &&
          inicio.startsWith(`${dataSelecionada} `) && instanteDoSlot(inicio) !== consulta.inicio
        );
        if (ativo) setDisponibilidade({ data: dataSelecionada, horarios: [...new Set(horarios)], erro: "" });
      } catch (erro) {
        if (ativo) setDisponibilidade({
          data: dataSelecionada,
          horarios: [],
          erro: erro.response?.data?.erro || "Não foi possível carregar os horários disponíveis.",
        });
      }
    }

    carregarHorarios();
    return () => { ativo = false; };
  }, [consulta.medicoId, consulta.inicio, dataSelecionada, podeAlterar, tentativa]);

  const meses = useMemo(() => {
    const hoje = new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const data = new Date(hoje.getFullYear(), hoje.getMonth() + i, 1);
      return { ano: data.getFullYear(), mes: data.getMonth(), chave: `${data.getFullYear()}-${data.getMonth()}` };
    });
  }, []);
  const [indiceMes, setIndiceMes] = useState(() => {
    const partes = extrairData(dataOriginal);
    if (!partes) return 0;
    const agora = new Date();
    const diferenca = (partes.ano - agora.getFullYear()) * 12 + partes.mes - agora.getMonth();
    return diferenca >= 0 && diferenca < 12 ? diferenca : 0;
  });
  const mesAtual = meses[indiceMes];
  const nome = consulta.medico || consulta.nome_medico || "Médico não informado";
  const iniciais = consulta.iniciais || nome.replace(/^(Dr\.|Dra\.)\s*/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();

  const disponibilidadeDoDia = disponibilidade?.data === dataSelecionada ? disponibilidade : null;
  const carregandoHorarios = Boolean(dataSelecionada && !disponibilidadeDoDia);
  const horarios = disponibilidadeDoDia?.horarios.filter((inicio) => instanteDoSlot(inicio) > Date.now()) ?? [];
  const podeManterHorario = !reagendamento && dataSelecionada === dataOriginal;
  const manteveHorario = podeManterHorario && horarioSelecionado === HORARIO_ATUAL;
  const novoInicio = horarios.find((inicio) => inicio === horarioSelecionado);
  const horarioNovo = manteveHorario ? horarioOriginal : novoInicio ? formatarHorario(novoInicio.slice(11)) : "";
  const motivoAlterado = !reagendamento && motivo.trim() !== motivoOriginal.trim();
  const valido = podeAlterar && (Boolean(novoInicio) || (manteveHorario && motivoAlterado));

  function selecionarData(novaData) {
    if (novaData === dataSelecionada) return;
    setDataSelecionada(novaData);
    setHorarioSelecionado(!reagendamento && novaData === dataOriginal ? HORARIO_ATUAL : "");
    setDisponibilidade(null);
    setErroEnvio("");
  }

  function tentarNovamente() {
    setDisponibilidade(null);
    setTentativa((valor) => valor + 1);
  }

  async function salvar() {
    if (envioEmAndamento.current) return;
    if (!valido || consulta.inicio <= Date.now() || (novoInicio && instanteDoSlot(novoInicio) <= Date.now())) {
      setMostrarConfirmacao(false);
      setErroEnvio("Revise a consulta e escolha um horário futuro disponível antes de continuar.");
      return;
    }

    envioEmAndamento.current = true;
    setSalvando(true);
    setErroEnvio("");

    try {
      if (reagendamento) {
        await api.post("/solicitacoes-agendamento", {
          id_agendamento: consulta.id,
          tipo: "reagendamento",
          nova_data: novoInicio.slice(0, 10),
          novo_horario: novoInicio.slice(11),
          motivo: motivo.trim() || null,
        });
      } else {
        const alteracoes = {};
        if (novoInicio) alteracoes.data_hora_inicio = novoInicio;
        if (motivoAlterado) alteracoes.motivo_consulta = motivo.trim() || null;
        await api.patch(`/agendamentos/${consulta.id}`, alteracoes);
      }
      setMostrarConfirmacao(false);
      setMostrarResultado(true);
    } catch (erro) {
      envioEmAndamento.current = false;
      setMostrarConfirmacao(false);
      setErroEnvio(erro.response?.data?.erro || (reagendamento
        ? "Não foi possível enviar a solicitação. Tente novamente."
        : "Não foi possível salvar as alterações. Tente novamente."));
      if (novoInicio && [400, 409].includes(erro.response?.status)) tentarNovamente();
    } finally {
      setSalvando(false);
    }
  }

  function fecharConfirmacao() {
    if (!envioEmAndamento.current) setMostrarConfirmacao(false);
  }

  const comparacao = {
    antigo: dataOriginal,
    novo: dataSelecionada,
    horarioAntigo: horarioOriginal,
    horarioNovo,
    motivoAntigo: motivoOriginal,
    motivoNovo: motivo,
    exibirMotivo: !reagendamento,
  };
  const voltar = () => navigation.goBack();

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#EFF0EE" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.voltarBotao} onPress={voltar} disabled={salvando} accessibilityLabel="Voltar">
            <ArrowLeft size={21} color="#1D3329" />
          </TouchableOpacity>
          <View style={styles.headerTexto}>
            <Text style={styles.headerTitulo}>{reagendamento ? "Solicitar reagendamento" : "Editar consulta"}</Text>
            <Text style={styles.headerSubtitulo}>{reagendamento ? "Escolha uma nova data e horário" : "Altere a data, o horário ou o motivo"}</Text>
          </View>
        </View>

        <ScrollView style={styles.flex} contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {!podeAlterar ? (
            <Text style={styles.semHorarios}>Esta consulta não está disponível para alterações.</Text>
          ) : (
            <>
              <View style={styles.avisoTopo}>
                <View style={styles.avisoTopoIcone}><CalendarClock size={22} color="#FFFFFF" /></View>
                <View style={styles.flex}>
                  <Text style={styles.avisoTopoTitulo}>{reagendamento ? "Reagendamento sujeito à aprovação" : "Edite sua consulta pendente"}</Text>
                  <Text style={styles.avisoTopoDescricao}>{reagendamento
                    ? "O horário atual continua válido até a clínica aprovar a solicitação."
                    : "Você pode manter o horário atual se quiser alterar apenas o motivo."}</Text>
                </View>
              </View>

              <View style={styles.tituloSecaoLinha}>
                <Text style={styles.tituloSecao}>Consulta atual</Text>
                <View style={[styles.badge, reagendamento && styles.badgeConfirmada]}>
                  <View style={[styles.badgePonto, reagendamento && styles.badgePontoConfirmada]} />
                  <Text style={[styles.badgeTexto, reagendamento && styles.badgeTextoConfirmada]}>{reagendamento ? "Confirmada" : "Aguardando confirmação"}</Text>
                </View>
              </View>
              <View style={styles.cardConsulta}>
                <View style={styles.medicoLinha}>
                  <AvatarMedicoPaciente foto={consulta.foto ?? consulta.foto_medico} style={styles.avatar}>
                    <Text style={styles.avatarTexto}>{iniciais}</Text>
                  </AvatarMedicoPaciente>
                  <View style={styles.flex}>
                    <Text style={styles.medicoNome}>{nome}</Text>
                    <Text style={styles.medicoEspecialidade}>{consulta.especialidade || "Especialidade não informada"}</Text>
                    <View style={styles.medicoTipo}><Stethoscope size={13} color="#93A399" /><Text style={styles.medicoTipoTexto}>Consulta médica</Text></View>
                  </View>
                </View>
                <View style={styles.linhaDivisoria} />
                <View style={styles.metaLinha}><CalendarDays size={17} color="#2B5443" /><Text style={styles.metaTexto}>{formatarData(dataOriginal)}</Text></View>
                <View style={styles.metaLinha}><Clock3 size={17} color="#2B5443" /><Text style={styles.metaTexto}>{horarioOriginal} h</Text></View>
                <View style={styles.metaLinha}><FileText size={17} color="#2B5443" /><Text style={styles.metaTexto}>Motivo: {motivoOriginal || "Não informado"}</Text></View>
              </View>

              <View style={styles.secaoCabecalho}><Text style={styles.tituloSecao}>1. Escolha uma nova data</Text><Text style={styles.subtituloSecao}>Navegue pelos próximos 12 meses</Text></View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.mesesLista}>
                {meses.map((item, index) => (
                  <TouchableOpacity key={item.chave} onPress={() => setIndiceMes(index)} style={[styles.mesChip, indiceMes === index && styles.mesChipAtivo]}>
                    <Text style={[styles.mesChipNome, indiceMes === index && styles.mesChipTextoAtivo]}>{MESES[item.mes].slice(0, 3)}</Text>
                    <Text style={[styles.mesChipAno, indiceMes === index && styles.mesChipTextoAtivo]}>{item.ano}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <View style={styles.mesNavegacao}>
                <TouchableOpacity disabled={indiceMes === 0} onPress={() => setIndiceMes((n) => n - 1)} style={[styles.mesSeta, indiceMes === 0 && styles.botaoInativo]} accessibilityLabel="Mês anterior"><ChevronLeft size={21} color="#2F4439" /></TouchableOpacity>
                <Text style={styles.mesTitulo}>{MESES[mesAtual.mes]} de {mesAtual.ano}</Text>
                <TouchableOpacity disabled={indiceMes === meses.length - 1} onPress={() => setIndiceMes((n) => n + 1)} style={[styles.mesSeta, indiceMes === meses.length - 1 && styles.botaoInativo]} accessibilityLabel="Próximo mês"><ChevronRight size={21} color="#2F4439" /></TouchableOpacity>
              </View>
              <MesCalendario ano={mesAtual.ano} mes={mesAtual.mes} selecionada={dataSelecionada} dataOriginal={dataOriginal} onSelecionar={selecionarData} />

              <View style={styles.secaoCabecalho}><Text style={styles.tituloSecao}>2. Selecione um horário</Text><Text style={styles.subtituloSecao}>Horários para {formatarData(dataSelecionada)}</Text></View>
              <View style={styles.horariosCard}>
                {(podeManterHorario || horarios.length > 0) && (
                  <View style={styles.horariosGrade}>
                    {(podeManterHorario ? [HORARIO_ATUAL, ...horarios] : horarios).map((inicio) => {
                      const atual = inicio === HORARIO_ATUAL;
                      const hora = atual ? horarioOriginal : formatarHorario(inicio.slice(11));
                      const ativo = inicio === horarioSelecionado;
                      return (
                        <TouchableOpacity key={inicio} onPress={() => setHorarioSelecionado(inicio)}
                          accessibilityRole="button" accessibilityLabel={atual ? `Manter horário atual, ${hora}` : hora}
                          accessibilityState={{ selected: ativo }} style={[styles.horarioBotao, ativo && styles.horarioBotaoAtivo]}>
                          <Clock3 size={14} color={ativo ? "#FFFFFF" : "#2B5443"} />
                          <Text style={[styles.horarioTexto, ativo && styles.horarioTextoAtivo]}>{hora}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
                {podeManterHorario && <Text style={styles.horarioAtualNota}>Horário atual da consulta: {horarioOriginal} h.</Text>}
                {carregandoHorarios ? (
                  <View style={styles.estadoHorarios}><ActivityIndicator color="#2B5443" /><Text style={styles.subtituloSecao}>Buscando horários disponíveis...</Text></View>
                ) : disponibilidadeDoDia?.erro ? (
                  <View style={styles.estadoHorarios}>
                    <Text style={styles.erroTexto}>{disponibilidadeDoDia.erro}</Text>
                    <TouchableOpacity onPress={tentarNovamente} accessibilityRole="button"><Text style={styles.tentarNovamenteTexto}>Tentar novamente</Text></TouchableOpacity>
                  </View>
                ) : !horarios.length && <Text style={styles.semHorarios}>Nenhum novo horário disponível neste dia.</Text>}
              </View>

              <View style={styles.secaoCabecalho}><Text style={styles.tituloSecao}>{reagendamento ? "3. Motivo do reagendamento" : "3. Motivo da consulta"}</Text><Text style={styles.subtituloSecao}>Opcional</Text></View>
              <View style={styles.motivoCard}>
                <TextInput style={styles.motivoInput} value={motivo} onChangeText={setMotivo} multiline maxLength={500} placeholder={reagendamento ? "Descreva o motivo do reagendamento..." : "Descreva o motivo da consulta..."} placeholderTextColor="#93A399" textAlignVertical="top" />
                <Text style={styles.caracteres}>{motivo.length}/500</Text>
              </View>

              <View style={styles.resumoNovo}>
                <View style={styles.resumoTituloLinha}><ShieldCheck size={20} color="#2B5443" /><Text style={styles.resumoTitulo}>Resumo das alterações</Text></View>
                <Comparacao {...comparacao} />
              </View>
              <View style={styles.infoRodape}><Info size={15} color="#6B7D73" /><Text style={styles.infoRodapeTexto}>{reagendamento ? "A clínica avaliará a nova data e o horário solicitados." : "Após a edição, a consulta continuará aguardando a confirmação da clínica."}</Text></View>
            </>
          )}
        </ScrollView>

        <View style={styles.footer}>
          {!!erroEnvio && <Text style={[styles.erroTexto, styles.erroEnvio]} accessibilityLiveRegion="polite">{erroEnvio}</Text>}
          <TouchableOpacity style={[styles.confirmarBotao, (!valido || salvando) && styles.confirmarBotaoDesabilitado]} disabled={!valido || salvando} onPress={() => setMostrarConfirmacao(true)}>
            <Check size={19} color="#FFFFFF" /><Text style={styles.confirmarTexto}>{reagendamento ? "Revisar reagendamento" : "Revisar alterações"}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      <Modal transparent visible={mostrarConfirmacao || mostrarResultado} animationType="fade" onRequestClose={mostrarResultado ? voltar : fecharConfirmacao}>
        <View style={styles.modalFundo}>
          <View style={styles.modalCard}>
            {mostrarResultado ? (
              <>
                <View style={[styles.modalIcone, { backgroundColor: "#E3EEE6" }]}><CheckCircle2 size={32} color="#2F6B50" /></View>
                <Text style={styles.modalTitulo}>{reagendamento ? "Solicitação enviada" : "Consulta atualizada"}</Text>
                <Text style={styles.modalDescricao}>{reagendamento
                  ? "Aguarde a avaliação da clínica. Até lá, sua consulta segue no horário atual."
                  : "As alterações foram salvas. A consulta aguarda a confirmação da clínica."}</Text>
                <TouchableOpacity style={styles.modalConcluir} onPress={voltar}><Text style={styles.modalConfirmarTexto}>Concluir</Text></TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity onPress={fecharConfirmacao} disabled={salvando} style={styles.modalFechar} accessibilityLabel="Fechar"><X size={21} color="#6B7D73" /></TouchableOpacity>
                <View style={styles.modalIcone}><ShieldCheck size={30} color="#2B5443" /></View>
                <Text style={styles.modalTitulo}>{reagendamento ? "Solicitar reagendamento?" : "Confirmar alterações?"}</Text>
                <Text style={styles.modalDescricao}>Confira o agendamento atual e a nova escolha antes de continuar.</Text>
                <Comparacao {...comparacao} />
                <View style={styles.modalAcoes}>
                  <TouchableOpacity style={styles.modalVoltar} onPress={fecharConfirmacao} disabled={salvando}><Text style={styles.modalVoltarTexto}>Voltar</Text></TouchableOpacity>
                  <TouchableOpacity style={styles.modalConfirmar} onPress={salvar} disabled={salvando}>
                    {salvando ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.modalConfirmarTexto}>{reagendamento ? "Enviar solicitação" : "Salvar alterações"}</Text>}
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
