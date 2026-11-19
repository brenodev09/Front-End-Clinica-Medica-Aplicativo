import React, { useMemo, useState } from "react";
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

// PROTÓTIPO VISUAL: sem requisições à API e sem gravação no banco.
// É possível enviar a consulta real ao navegar:
// navigation.navigate("EditarConsulta", { consulta: item });
// Campos esperados: medico, especialidade, data (YYYY-MM-DD), horario (HH:mm), motivo.
const CONSULTA_EXEMPLO = {
  id: 1,
  medico: "Dra. Mariana Costa",
  especialidade: "Dermatologia",
  data: "2026-11-25",
  horario: "14:00",
  motivo: "Consulta de acompanhamento",
  iniciais: "MC",
};

const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];
const DIAS = ["D", "S", "T", "Q", "Q", "S", "S"];
const HORARIOS_EXEMPLO = ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00"];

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
const horarioEhFuturo = (data, hora) => `${data}T${hora}` > `${getHoje()}T${doisDigitos(new Date().getHours())}:${doisDigitos(new Date().getMinutes())}`;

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
        <View style={styles.legendaItem}><View style={[styles.legendaPonto, { backgroundColor: "#2563EB" }]} /><Text style={styles.legendaTexto}>Selecionado</Text></View>
        <View style={styles.legendaItem}><View style={[styles.legendaPonto, { backgroundColor: "#CBD5E1" }]} /><Text style={styles.legendaTexto}>Indisponível</Text></View>
      </View>
      <View style={styles.calendarioGrade}>
        {DIAS.map((dia, i) => (
          <View key={`cab-${i}`} style={styles.calendarioCelula}><Text style={styles.diaSemana}>{dia}</Text></View>
        ))}
        {dias.map((dia, i) => {
          if (!dia) return <View key={`vazio-${i}`} style={styles.calendarioCelula} />;
          const chave = paraChave(ano, mes, dia);
          // Dados fictícios: domingos e datas passadas ficam indisponíveis.
          const indisponivel = chave < hoje || new Date(ano, mes, dia).getDay() === 0;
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
      <Text style={styles.calendarioNota}>Datas e horários são demonstrativos. A disponibilidade real será consultada na API.</Text>
    </View>
  );
}

function Comparacao({ antigo, novo, horarioAntigo, horarioNovo, motivoAntigo, motivoNovo }) {
  const alterouData = antigo !== novo;
  const alterouHorario = horarioAntigo !== horarioNovo;
  const alterouMotivo = (motivoAntigo || "").trim() !== (motivoNovo || "").trim();
  return (
    <View style={styles.comparacao}>
      <View style={styles.comparacaoColuna}>
        <Text style={styles.comparacaoRotulo}>ATUAL</Text>
        <Text style={styles.comparacaoData}>{formatarData(antigo)}</Text>
        <Text style={styles.comparacaoHora}>{horarioAntigo || "--:--"} h</Text>
        <Text style={styles.comparacaoMotivo} numberOfLines={2}>Motivo: {motivoAntigo || "Não informado"}</Text>
      </View>
      <View style={styles.comparacaoSeta}><ArrowRight size={17} color="#2563EB" /></View>
      <View style={[styles.comparacaoColuna, styles.comparacaoColunaNova]}>
        <Text style={[styles.comparacaoRotulo, { color: "#2563EB" }]}>NOVO</Text>
        <Text style={styles.comparacaoData}>{formatarData(novo)}</Text>
        <Text style={styles.comparacaoHora}>{horarioNovo || "--:--"} h</Text>
        <Text style={styles.comparacaoMotivo} numberOfLines={2}>Motivo: {motivoNovo || "Não informado"}</Text>
      </View>
      {!alterouData && !alterouHorario && !alterouMotivo && <Text style={styles.semAlteracoes}>Nenhuma alteração identificada.</Text>}
    </View>
  );
}

export default function EditarConsulta({ navigation, route }) {
  const consulta = route?.params?.consulta || CONSULTA_EXEMPLO;
  const dataOriginal = consulta.data || CONSULTA_EXEMPLO.data;
  const horarioOriginal = String(consulta.horario || CONSULTA_EXEMPLO.horario).slice(0, 5);
  const motivoOriginal = consulta.motivo ?? consulta.motivo_consulta ?? "";
  const [dataSelecionada, setDataSelecionada] = useState(dataOriginal >= getHoje() ? dataOriginal : "");
  const [horarioSelecionado, setHorarioSelecionado] = useState(horarioOriginal);
  const [motivo, setMotivo] = useState(motivoOriginal);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [mostrarResultado, setMostrarResultado] = useState(false);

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

  const horarios = useMemo(() => HORARIOS_EXEMPLO.filter((horario) => dataSelecionada && horarioEhFuturo(dataSelecionada, horario)), [dataSelecionada]);
  const alterou = dataSelecionada !== dataOriginal || horarioSelecionado !== horarioOriginal || motivo.trim() !== motivoOriginal.trim();
  const valido = Boolean(dataSelecionada && horarioSelecionado && horarioEhFuturo(dataSelecionada, horarioSelecionado) && alterou);

  const selecionarData = (novaData) => {
    setDataSelecionada(novaData);
    setHorarioSelecionado(novaData === dataOriginal ? horarioOriginal : "");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F9FC" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.voltarBotao} onPress={() => navigation?.goBack()} accessibilityLabel="Voltar">
            <ArrowLeft size={21} color="#0F172A" />
          </TouchableOpacity>
          <View style={styles.headerTexto}>
            <Text style={styles.headerTitulo}>Editar consulta</Text>
            <Text style={styles.headerSubtitulo}>Escolha uma nova data e horário</Text>
          </View>
        </View>

        <ScrollView style={styles.flex} contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.avisoTopo}>
            <View style={styles.avisoTopoIcone}><CalendarClock size={22} color="#FFFFFF" /></View>
            <View style={styles.flex}>
              <Text style={styles.avisoTopoTitulo}>Seu atendimento, no seu tempo</Text>
              <Text style={styles.avisoTopoDescricao}>Escolha uma nova data e revise as alterações antes de confirmar.</Text>
            </View>
          </View>

          <View style={styles.tituloSecaoLinha}><Text style={styles.tituloSecao}>Consulta atual</Text><View style={styles.badge}><View style={styles.badgePonto} /><Text style={styles.badgeTexto}>Agendada</Text></View></View>
          <View style={styles.cardConsulta}>
            <View style={styles.medicoLinha}>
              <View style={styles.avatar}><Text style={styles.avatarTexto}>{iniciais}</Text></View>
              <View style={styles.flex}>
                <Text style={styles.medicoNome}>{nome}</Text>
                <Text style={styles.medicoEspecialidade}>{consulta.especialidade || "Especialidade não informada"}</Text>
                <View style={styles.medicoTipo}><Stethoscope size={13} color="#94A3B8" /><Text style={styles.medicoTipoTexto}>Consulta médica</Text></View>
              </View>
            </View>
            <View style={styles.linhaDivisoria} />
            <View style={styles.metaLinha}><CalendarDays size={17} color="#2563EB" /><Text style={styles.metaTexto}>{formatarData(dataOriginal)}</Text></View>
            <View style={styles.metaLinha}><Clock3 size={17} color="#2563EB" /><Text style={styles.metaTexto}>{horarioOriginal} h</Text></View>
            <View style={styles.metaLinha}><FileText size={17} color="#2563EB" /><Text style={styles.metaTexto}>Motivo: {motivoOriginal || "Não informado"}</Text></View>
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
            <TouchableOpacity disabled={indiceMes === 0} onPress={() => setIndiceMes((n) => n - 1)} style={[styles.mesSeta, indiceMes === 0 && styles.botaoInativo]} accessibilityLabel="Mês anterior"><ChevronLeft size={21} color="#334155" /></TouchableOpacity>
            <Text style={styles.mesTitulo}>{MESES[mesAtual.mes]} de {mesAtual.ano}</Text>
            <TouchableOpacity disabled={indiceMes === meses.length - 1} onPress={() => setIndiceMes((n) => n + 1)} style={[styles.mesSeta, indiceMes === meses.length - 1 && styles.botaoInativo]} accessibilityLabel="Próximo mês"><ChevronRight size={21} color="#334155" /></TouchableOpacity>
          </View>
          <MesCalendario ano={mesAtual.ano} mes={mesAtual.mes} selecionada={dataSelecionada} dataOriginal={dataOriginal} onSelecionar={selecionarData} />

          <View style={styles.secaoCabecalho}><Text style={styles.tituloSecao}>2. Selecione um horário</Text><Text style={styles.subtituloSecao}>{dataSelecionada ? `Horários ilustrativos para ${formatarData(dataSelecionada)}` : "Selecione uma data no calendário"}</Text></View>
          <View style={styles.horariosCard}>
            {dataSelecionada && horarios.length ? (
              <View style={styles.horariosGrade}>
                {horarios.map((hora) => {
                  const ativo = hora === horarioSelecionado;
                  return <TouchableOpacity key={hora} onPress={() => setHorarioSelecionado(hora)} style={[styles.horarioBotao, ativo && styles.horarioBotaoAtivo]}><Clock3 size={14} color={ativo ? "#FFFFFF" : "#2563EB"}/><Text style={[styles.horarioTexto, ativo && styles.horarioTextoAtivo]}>{hora}</Text></TouchableOpacity>;
                })}
              </View>
            ) : <Text style={styles.semHorarios}>{dataSelecionada ? "Não há horários de exemplo restantes para este dia." : "Escolha uma data para visualizar os horários."}</Text>}
            {dataSelecionada === dataOriginal && !horarios.includes(horarioOriginal) && horarioEhFuturo(dataOriginal, horarioOriginal) && <Text style={styles.horarioAtualNota}>Horário original: {horarioOriginal} h (não incluído na grade ilustrativa).</Text>}
          </View>

          <View style={styles.secaoCabecalho}><Text style={styles.tituloSecao}>3. Motivo da consulta</Text><Text style={styles.subtituloSecao}>Opcional — atualize caso necessário</Text></View>
          <View style={styles.motivoCard}>
            <TextInput style={styles.motivoInput} value={motivo} onChangeText={setMotivo} multiline maxLength={500} placeholder="Descreva brevemente o motivo da consulta..." placeholderTextColor="#94A3B8" textAlignVertical="top" />
            <Text style={styles.caracteres}>{motivo.length}/500</Text>
          </View>

          <View style={styles.resumoNovo}>
            <View style={styles.resumoTituloLinha}><ShieldCheck size={20} color="#2563EB" /><Text style={styles.resumoTitulo}>Resumo das alterações</Text></View>
            <Comparacao antigo={dataOriginal} novo={dataSelecionada} horarioAntigo={horarioOriginal} horarioNovo={horarioSelecionado} motivoAntigo={motivoOriginal} motivoNovo={motivo} />
          </View>
          <View style={styles.infoRodape}><Info size={15} color="#64748B" /><Text style={styles.infoRodapeTexto}>Este é um protótipo. Nenhuma alteração será enviada ao servidor.</Text></View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={[styles.confirmarBotao, !valido && styles.confirmarBotaoDesabilitado]} disabled={!valido} onPress={() => setMostrarConfirmacao(true)}>
            <Check size={19} color="#FFFFFF" /><Text style={styles.confirmarTexto}>Revisar reagendamento</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      <Modal transparent visible={mostrarConfirmacao} animationType="fade" onRequestClose={() => setMostrarConfirmacao(false)}>
        <View style={styles.modalFundo}>
          <View style={styles.modalCard}>
            <TouchableOpacity onPress={() => setMostrarConfirmacao(false)} style={styles.modalFechar} accessibilityLabel="Fechar"><X size={21} color="#64748B"/></TouchableOpacity>
            <View style={styles.modalIcone}><ShieldCheck size={30} color="#2563EB" /></View>
            <Text style={styles.modalTitulo}>Confirmar alterações?</Text>
            <Text style={styles.modalDescricao}>Confira o agendamento atual e a nova escolha antes de continuar.</Text>
            <Comparacao antigo={dataOriginal} novo={dataSelecionada} horarioAntigo={horarioOriginal} horarioNovo={horarioSelecionado} motivoAntigo={motivoOriginal} motivoNovo={motivo} />
            <View style={styles.modalAcoes}>
              <TouchableOpacity style={styles.modalVoltar} onPress={() => setMostrarConfirmacao(false)}><Text style={styles.modalVoltarTexto}>Voltar</Text></TouchableOpacity>
              <TouchableOpacity style={styles.modalConfirmar} onPress={() => { setMostrarConfirmacao(false); setMostrarResultado(true); }}><Text style={styles.modalConfirmarTexto}>Confirmar prévia</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal transparent visible={mostrarResultado} animationType="fade" onRequestClose={() => setMostrarResultado(false)}>
        <View style={styles.modalFundo}>
          <View style={styles.modalCard}>
            <View style={[styles.modalIcone, { backgroundColor: "#DCFCE7" }]}><CheckCircle2 size={32} color="#16A34A" /></View>
            <Text style={styles.modalTitulo}>Prévia confirmada!</Text>
            <Text style={styles.modalDescricao}>Você visualizou o resultado do reagendamento. Como esta tela ainda não está integrada, sua consulta original não foi alterada.</Text>
            <TouchableOpacity style={[styles.modalConfirmar, { width: "100%" }]} onPress={() => setMostrarResultado(false)}><Text style={styles.modalConfirmarTexto}>Continuar editando</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
