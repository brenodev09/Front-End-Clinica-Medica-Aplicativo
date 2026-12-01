
import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  CalendarClock,
  CalendarDays,
  ChevronRight,
  Clock3,
  Stethoscope,
  Pencil,
  X,
  AlertCircle,
  CalendarPlus,
  CalendarX2,
  BookText
} from "lucide-react-native";

import styles from "../../styles/user/minhasConsultas";
import { api } from "../../services/api";
import { buscarSolicitacoesAgendamento, ROTULOS_TIPO_SOLICITACAO } from "../../services/solicitacoesAgendamento";
import { useAuth } from "../../context/authContext";
import { useFocusEffect } from "@react-navigation/native";

// Converte os dados da rota GET para o formato dos cards.
// Recomenda-se DATE_FORMAT no SELECT do backend para preservar o horário da clínica.
const extrairDataHora = (valor) => {
  if (!valor) return { data: "", horario: "" };
  const texto = String(valor);
  if (texto.includes("T") && /(?:Z|[+-]\d{2}:?\d{2})$/.test(texto)) {
    const dataObj = new Date(texto);
    if (!Number.isNaN(dataObj.getTime())) {
      const data = [dataObj.getFullYear(), String(dataObj.getMonth() + 1).padStart(2, "0"), String(dataObj.getDate()).padStart(2, "0")].join("-");
      const horario = [String(dataObj.getHours()).padStart(2, "0"), String(dataObj.getMinutes()).padStart(2, "0")].join(":");
      return { data, horario };
    }
  }
  return { data: texto.slice(0, 10), horario: texto.slice(11, 16) };
};

const adaptarConsulta = (item) => {
  const { data, horario } = extrairDataHora(item.data_hora_inicio);
  const dataHora = String(item.data_hora_inicio ?? "").replace(" ", "T");
  const inicio = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(dataHora) ? Date.parse(dataHora) : NaN;
  const medico = item.nome_medico || "Médico não informado";
  const iniciais = medico.replace(/^(Dr\.|Dra\.)\s*/i, "")
    .trim().split(/\s+/).slice(0, 2).map((nome) => nome[0]?.toUpperCase() || "").join("");
  return {
    id: item.id,
    medicoId: item.medico_id,
    medico,
    especialidade: item.especialidade || "Especialidade não informada",
    data,
    horario,
    inicio,
    status: item.status,
    motivo: item.motivo_consulta,
    iniciais,
    corAvatar: "#DBEAFE",
  };
};

const temStatusAtivo = (status) => status === "pendente" || status === "agendado";

const CORES_STATUS = {
  pendente: {
    titulo: "Aguardando confirmação",
    fundo: "#FEF3C7",
    texto: "#B45309",
    ponto: "#F59E0B",
  },
  agendado: {
    titulo: "Confirmada",
    fundo: "#DCFCE7",
    texto: "#15803D",
    ponto: "#22C55E",
  },
  concluido: {
    titulo: "Concluída",
    fundo: "#E8EDF5",
    texto: "#64748B",
    ponto: "#94A3B8",
  },
  faltou: { titulo: "Não compareceu", fundo: "#FFEDD5", texto: "#C2410C", ponto: "#F97316" },
  cancelado: {
    titulo: "Cancelada",
    fundo: "#FEE2E2",
    texto: "#DC2626",
    ponto: "#EF4444",
  },
};

const formatarData = (data) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data || "")) return "Data indisponível";
  const [ano, mes, dia] = data.split("-").map(Number);

  return new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

function StatusConsulta({ status }) {
  const config = CORES_STATUS[status];

  return (
    <View style={[styles.statusBadge, { backgroundColor: config.fundo }]}>
      <View style={[styles.statusPonto, { backgroundColor: config.ponto }]} />
      <Text style={[styles.statusTexto, { color: config.texto }]}>
        {config.titulo}
      </Text>
    </View>
  );
}

function ConsultaCard({ consulta, solicitacao, mostrarAcoes, onEditar, onCancelar, onAcompanhar }) {
  const pendente = consulta.status === "pendente";

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <Text style={styles.cardData}>{formatarData(consulta.data)}</Text>
        <StatusConsulta status={consulta.status} />
      </View>

      <View style={styles.cardConteudo}>
        <View style={[styles.avatar, { backgroundColor: consulta.corAvatar }]}>
          <Text style={styles.avatarTexto}>{consulta.iniciais}</Text>
        </View>

        <View style={styles.medicoInformacoes}>
          <Text style={styles.medicoNome}>{consulta.medico}</Text>
          <Text style={styles.medicoEspecialidade}>
            {consulta.especialidade}
          </Text>
          <View style={styles.registroLinha}>
            <Stethoscope size={13} color="#94A3B8" />
            <Text style={styles.registroTexto}>Consulta médica</Text>
          </View>
        </View>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.infoLinha}>
          <CalendarDays size={17} color="#2563EB" />
          <Text style={styles.infoTexto}>{formatarData(consulta.data)}</Text>
        </View>

        <View style={styles.infoLinha}>
          <Clock3 size={17} color="#2563EB" />
          <Text style={styles.infoTexto}>{consulta.horario} h</Text>
        </View>

        <View style={styles.infoLinha}>
          <BookText size={17} color="#2563EB" />
          <Text style={styles.infoTexto}>
            Motivo: {consulta.motivo || "Não informado"}
          </Text>
        </View>


      </View>

      {solicitacao && (
        <View style={styles.cardRodape}>
          <View style={styles.avisoSolicitacao}>
            <CalendarClock size={18} color="#B45309" />
            <Text style={styles.avisoSolicitacaoTexto}>
              <Text style={styles.avisoSolicitacaoTitulo}>
                {ROTULOS_TIPO_SOLICITACAO[solicitacao.tipo]}
              </Text>
              {"\n"}Aguardando análise administrativa
            </Text>
          </View>
          <TouchableOpacity style={styles.detalhesBotao} onPress={onAcompanhar} accessibilityRole="button">
            <Text style={styles.detalhesTexto}>Acompanhar solicitação</Text>
            <ChevronRight size={16} color="#2563EB" />
          </TouchableOpacity>
        </View>
      )}

      {mostrarAcoes && !solicitacao && (
        <View style={styles.cardRodape}>
          <View style={styles.acoesContainer}>
            <TouchableOpacity
              style={styles.editarBotao}
              onPress={() => onEditar(consulta)}
              accessibilityRole="button"
              activeOpacity={0.7}
            >
              <Pencil size={15} color="#2563EB" />
              <Text style={styles.editarTexto}>{pendente ? "Editar consulta" : "Solicitar reagendamento"}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelarBotao}
              onPress={() => onCancelar(consulta)}
              accessibilityRole="button"
              activeOpacity={0.7}
            >
              <X size={15} color="#DC2626" />
              <Text style={styles.cancelarTexto}>{pendente ? "Cancelar consulta" : "Solicitar cancelamento"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

function EstadoVazio({ aba, onAgendar }) {
  const mensagens = {
    proximas: {
      titulo: "Nenhuma consulta futura",
      descricao: "Seus próximos agendamentos aparecerão aqui.",
    },
    historico: {
      titulo: "Nenhuma consulta anterior",
      descricao: "Seu histórico de consultas aparecerá aqui.",
    },
    canceladas: {
      titulo: "Nenhuma consulta cancelada",
      descricao: "Você não possui agendamentos cancelados.",
    },
  };

  return (
    <View style={styles.estadoVazio}>
      <View style={styles.estadoVazioIcone}>
        <CalendarX2 size={37} color="#2563EB" strokeWidth={1.6} />
      </View>

      <Text style={styles.estadoVazioTitulo}>{mensagens[aba].titulo}</Text>
      <Text style={styles.estadoVazioDescricao}>
        {mensagens[aba].descricao}
      </Text>

      {aba === "proximas" && (
        <TouchableOpacity
          style={styles.estadoVazioBotao}
          onPress={onAgendar}
        >
          <CalendarPlus size={18} color="#FFFFFF" />
          <Text style={styles.estadoVazioBotaoTexto}>
            Agendar consulta
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function MinhasConsultas({ navigation, route }) {
  const { token, carregando: carregandoAuth } = useAuth();
  const [abaAtiva, setAbaAtiva] = useState("proximas");
  const [consultas, setConsultas] = useState([]);
  const [dadosSolicitacoes, setDadosSolicitacoes] = useState(null);
  const [agora, setAgora] = useState(Date.now);
  const [modal, setModal] = useState(null);
  const [carregandoConsultas, setCarregandoConsultas] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState("");
  const [cancelando, setCancelando] = useState(false);
  const [motivoCancelamento, setMotivoCancelamento] = useState("");
  const [erroCancelamento, setErroCancelamento] = useState("");
  const [mensagemCancelamento, setMensagemCancelamento] = useState("");
  const envioCancelamentoEmAndamento = useRef(false);
  const ultimaBusca = useRef(0);
  const buscaEmAndamento = useRef(false);

  const buscarConsultas = useCallback(async (refresh = false, ativo = () => true) => {
    const busca = ++ultimaBusca.current;
    const buscaAtiva = () => busca === ultimaBusca.current && ativo();
    if (!token) {
      if (buscaAtiva()) {
        setConsultas([]);
        setDadosSolicitacoes(null);
        setErro("Faça login para visualizar suas consultas.");
        setCarregandoConsultas(false);
        setAtualizando(false);
      }
      return;
    }
    buscaEmAndamento.current = true;
    if (refresh) setAtualizando(true);
    else setCarregandoConsultas(true);
    setErro("");
    try {
      const [resultadoConsultas, resultadoSolicitacoes] = await Promise.allSettled([
        api.get("/agendamentos"),
        buscarSolicitacoesAgendamento().then((itens) => {
          const pendentes = itens.filter((item) => item.status === "pendente");
          if (pendentes.some((item) => item.id_agendamento == null || !Object.hasOwn(ROTULOS_TIPO_SOLICITACAO, item.tipo))) {
            throw new Error("Solicitação pendente inválida na resposta do servidor.");
          }
          return pendentes;
        }),
      ]);
      if (!buscaAtiva()) return;

      if (resultadoSolicitacoes.status === "fulfilled") {
        setDadosSolicitacoes({ token, pendentes: resultadoSolicitacoes.value, erro: "" });
      } else {
        setDadosSolicitacoes((anteriores) => ({
          token,
          pendentes: anteriores?.token === token ? anteriores.pendentes : null,
          erro: "Não foi possível verificar as solicitações pendentes.",
        }));
      }

      if (resultadoConsultas.status === "rejected") throw resultadoConsultas.reason;
      const resposta = resultadoConsultas.value;
      if (!Array.isArray(resposta.data)) throw new Error("Resposta inesperada do servidor.");
      if (buscaAtiva()) setConsultas(resposta.data.map(adaptarConsulta));
    } catch (error) {
      console.error("Erro ao buscar consultas:", error.response?.data || error.message);
      if (buscaAtiva()) setErro(error.response?.data?.erro || "Não foi possível carregar suas consultas.");
    } finally {
      if (buscaAtiva()) {
        buscaEmAndamento.current = false;
        setCarregandoConsultas(false);
        setAtualizando(false);
      }
    }
  }, [token]);

  useFocusEffect(useCallback(() => {
    if (carregandoAuth) return undefined;
    setAgora(Date.now());
    let ativo = true;
    buscarConsultas(false, () => ativo);
    return () => { ativo = false; };
  }, [carregandoAuth, buscarConsultas]));

  useEffect(() => {
    let proximoInicio = Infinity;
    for (const consulta of consultas) {
      if (temStatusAtivo(consulta.status) && consulta.inicio > agora) {
        proximoInicio = Math.min(proximoInicio, consulta.inicio);
      }
    }
    if (!Number.isFinite(proximoInicio)) return;

    const espera = Math.max(0, proximoInicio - Date.now());
    const timer = setTimeout(() => setAgora(Date.now()), Math.min(espera, 2_147_483_647));
    return () => clearTimeout(timer);
  }, [consultas, agora]);

  const consultasFiltradas = useMemo(() => {
    return consultas.filter((consulta) => {
      if (abaAtiva === "canceladas") return consulta.status === "cancelado";
      const ativa = temStatusAtivo(consulta.status);
      const futura = consulta.inicio > agora;
      if (abaAtiva === "historico") {
        return ["concluido", "faltou"].includes(consulta.status) || (ativa && !futura);
      }
      return ativa && futura;
    }).sort((a, b) => {
      const aData = `${a.data}T${a.horario}`;
      const bData = `${b.data}T${b.horario}`;
      return abaAtiva === "proximas" ? aData.localeCompare(bData) : bData.localeCompare(aData);
    });
  }, [consultas, abaAtiva, agora]);

  const solicitacoesAtuais = dadosSolicitacoes?.token === token ? dadosSolicitacoes : null;
  const pendentes = solicitacoesAtuais?.pendentes;
  const erroSolicitacoes = solicitacoesAtuais?.erro;
  const pendentesPorConsulta = useMemo(() => new Map(
    pendentes?.map((item) => [String(item.id_agendamento), item])
  ), [pendentes]);
  const podeSolicitar = !!pendentes && !erroSolicitacoes && !carregandoConsultas && !atualizando;
  const acompanharSolicitacoes = () => navigation.navigate("MinhasSolicitacoes");

  const abrirEdicao = useCallback((consulta) => {
    if (consulta.inicio > Date.now()) navigation.navigate("EditarConsulta", { consulta });
  }, [navigation]);

  const { abrirProximas, reagendarId } = route.params || {};
  useEffect(() => {
    if (!abrirProximas) return;
    setAbaAtiva("proximas");
    if (buscaEmAndamento.current || carregandoConsultas || atualizando) return;

    navigation.setParams({ abrirProximas: undefined, reagendarId: undefined });
    if (reagendarId == null || erro) return;
    const consulta = consultas.find((item) => String(item.id) === String(reagendarId));
    if (consulta && temStatusAtivo(consulta.status) && !pendentesPorConsulta.has(String(consulta.id)) &&
        (consulta.status === "pendente" || podeSolicitar)) {
      abrirEdicao(consulta);
    }
  }, [abrirProximas, reagendarId, carregandoConsultas, atualizando, erro, consultas,
      pendentesPorConsulta, podeSolicitar, navigation, abrirEdicao]);

  const consultaCancelamento = modal?.consulta;
  const solicitacaoCancelamento = consultaCancelamento?.status === "agendado";
  const cancelamentoDisponivel = consultaCancelamento?.inicio > agora && consultas.some((consulta) =>
    consulta.id === consultaCancelamento.id && temStatusAtivo(consulta.status) &&
    consulta.status === consultaCancelamento.status && consulta.inicio === consultaCancelamento.inicio
  );

  const abrirCancelamento = (consulta) => {
    if (envioCancelamentoEmAndamento.current || !temStatusAtivo(consulta.status) || !(consulta.inicio > Date.now())) return;
    setMotivoCancelamento("");
    setErroCancelamento("");
    setMensagemCancelamento("");
    setModal({ tipo: "cancelar", consulta });
  };

  const confirmarCancelamento = async () => {
    if (!consultaCancelamento || envioCancelamentoEmAndamento.current) return;

    if (!cancelamentoDisponivel || !(consultaCancelamento.inicio > Date.now()) ||
      pendentesPorConsulta.has(String(consultaCancelamento.id)) || (solicitacaoCancelamento && !podeSolicitar)) {
      setModal(null);
      return;
    }
    envioCancelamentoEmAndamento.current = true;
    setCancelando(true);
    setErroCancelamento("");

    try {
      if (solicitacaoCancelamento) {
        await api.post("/solicitacoes-agendamento", {
          id_agendamento: consultaCancelamento.id,
          tipo: "cancelamento",
          motivo: motivoCancelamento.trim() || null,
        });
      } else {
        await api.patch(`/agendamentos/${consultaCancelamento.id}/cancelar`);
        setConsultas((anteriores) => anteriores.map((item) =>
          item.id === consultaCancelamento.id ? { ...item, status: "cancelado" } : item
        ));
      }
      setModal(null);
      const titulo = solicitacaoCancelamento ? "Solicitação enviada" : "Consulta cancelada";
      const descricao = solicitacaoCancelamento
        ? "Sua consulta continua confirmada até a clínica aprovar o cancelamento."
        : "Seu agendamento foi cancelado com sucesso.";
      if (Platform.OS === "web") {
        setMensagemCancelamento(`${titulo}. ${descricao}`);
      } else {
        Alert.alert(titulo, descricao);
      }
    } catch (error) {
      const mensagem = solicitacaoCancelamento ? "Não foi possível enviar a solicitação." : "Não foi possível cancelar a consulta.";
      console.error(mensagem, error.response?.data || error.message);
      setErroCancelamento(error.response?.data?.erro || `${mensagem} Tente novamente.`);
    } finally {
      await buscarConsultas(true);
      envioCancelamentoEmAndamento.current = false;
      setCancelando(false);
    }
  };

  const fecharModal = () => {
    if (envioCancelamentoEmAndamento.current) return;
    setModal(null);
    setErroCancelamento("");
  };

  const erroCancelamentoNaLista = !cancelando && !cancelamentoDisponivel && erroCancelamento;

  const abas = [
    { id: "proximas", titulo: "Próximas" },
    { id: "historico", titulo: "Histórico" },
    { id: "canceladas", titulo: "Canceladas" },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollConteudo}
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={() => buscarConsultas(true)}
            colors={["#2563EB"]}
            tintColor="#2563EB"
          />
        }
      >
        {/* Cabeçalho */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.voltarBotao}
            onPress={() => navigation?.goBack()}
          >
            <ArrowLeft size={22} color="#0F172A" />
          </TouchableOpacity>

          <View style={styles.headerTextos}>
            <Text style={styles.headerTitulo}>Minhas Consultas</Text>
            <Text style={styles.headerSubtitulo}>
              Acompanhe seus agendamentos
            </Text>
          </View>
        </View>

        {/* Resumo */}
        <View style={styles.resumoCard}>
          <View style={styles.resumoIcone}>
            <CalendarDays size={23} color="#FFFFFF" />
          </View>

          <View style={styles.resumoTextos}>
            <Text style={styles.resumoTitulo}>
              Seus cuidados em dia
            </Text>
            <Text style={styles.resumoDescricao}>
              Consulte seus agendamentos e organize sua saúde.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.solicitacoesCard}
          onPress={acompanharSolicitacoes}
          activeOpacity={0.7}
          accessibilityRole="button"
        >
          <View style={styles.solicitacoesIcone}>
            <CalendarClock size={20} color="#2563EB" />
          </View>
          <View style={styles.solicitacoesTextos}>
            <Text style={styles.solicitacoesTitulo}>Minhas solicitações</Text>
            <Text style={styles.solicitacoesSubtitulo}>
              Acompanhe seus pedidos de alteração de consultas
            </Text>
          </View>
          {!erroSolicitacoes && pendentes?.length > 0 && (
            <View style={styles.contador} accessible accessibilityLabel={`${pendentes.length} solicitações pendentes`}>
              <Text style={styles.contadorTexto}>{pendentes.length}</Text>
            </View>
          )}
          <ChevronRight size={18} color="#2563EB" />
        </TouchableOpacity>

        {!!erroSolicitacoes && (
          <TouchableOpacity
            style={[styles.detalhesBotao, styles.erroSolicitacoesBotao]}
            onPress={() => buscarConsultas(true)}
            accessibilityRole="button"
            disabled={atualizando}
          >
            <Text style={styles.erroSolicitacoes} accessibilityLiveRegion="polite">
              {erroSolicitacoes} Tentar novamente
            </Text>
          </TouchableOpacity>
        )}

        {/* Seção e filtros */}
        <View style={styles.secaoCabecalho}>
          <Text style={styles.secaoTitulo}>Meus agendamentos</Text>
          <Text style={styles.secaoSubtitulo}>
            Gerencie suas consultas médicas
          </Text>
        </View>

        <View style={styles.abasContainer}>
          {abas.map((aba) => (
            <TouchableOpacity
              key={aba.id}
              style={[
                styles.aba,
                abaAtiva === aba.id && styles.abaAtiva,
              ]}
              onPress={() => setAbaAtiva(aba.id)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.abaTexto,
                  abaAtiva === aba.id && styles.abaTextoAtivo,
                ]}
              >
                {aba.titulo}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Listagem */}
        <View style={styles.listagemHeader}>
          <Text style={styles.listagemTitulo}>
            {abaAtiva === "proximas"
              ? "Próximas consultas"
              : abaAtiva === "historico"
                ? "Consultas anteriores"
                : "Consultas canceladas"}
          </Text>

          <View style={styles.contador}>
            <Text style={styles.contadorTexto}>
              {consultasFiltradas.length}
            </Text>
          </View>
        </View>

        {!!(mensagemCancelamento || erroCancelamentoNaLista) && (
          <Text style={[styles.mensagemCancelamento, erroCancelamentoNaLista && styles.mensagemCancelamentoErro]} accessibilityLiveRegion="polite">
            {erroCancelamentoNaLista || mensagemCancelamento}
          </Text>
        )}

        {carregandoConsultas ? (
          <View style={{ paddingVertical: 45, alignItems: "center" }}>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={{ marginTop: 12, color: "#64748B" }}>Carregando suas consultas...</Text>
          </View>
        ) : erro ? (
          <View style={{ alignItems: "center", paddingVertical: 30 }}>
            <Text style={{ color: "#DC2626", textAlign: "center" }}>{erro}</Text>
            <TouchableOpacity onPress={() => buscarConsultas()} style={{ marginTop: 16 }}>
              <Text style={{ color: "#2563EB", fontWeight: "700" }}>Tentar novamente</Text>
            </TouchableOpacity>
          </View>
        ) : consultasFiltradas.length > 0 ? (
          <View style={styles.listaCards}>
            {consultasFiltradas.map((consulta) => (
              <ConsultaCard
                key={consulta.id}
                consulta={consulta}
                solicitacao={pendentesPorConsulta.get(String(consulta.id))}
                mostrarAcoes={abaAtiva === "proximas" && (consulta.status === "pendente" || podeSolicitar)}
                onAcompanhar={acompanharSolicitacoes}
                onEditar={abrirEdicao}
                onCancelar={abrirCancelamento}
              />
            ))}
          </View>
        ) : (
          <EstadoVazio aba={abaAtiva} onAgendar={() => setModal({ tipo: "agendar" })} />
        )}
      </ScrollView>

      <Modal
        visible={modal !== null && (!consultaCancelamento || cancelamentoDisponivel || cancelando)}
        transparent
        animationType="fade"
        onRequestClose={fecharModal}
      >
        <KeyboardAvoidingView style={styles.modalOverlay} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <ScrollView style={styles.modalScroll} keyboardShouldPersistTaps="handled">
            <View style={styles.modalConteudo}>
              <TouchableOpacity
                style={styles.modalFechar}
                onPress={fecharModal}
                disabled={cancelando}
                accessibilityLabel="Fechar"
              >
                <X size={21} color="#64748B" />
              </TouchableOpacity>

              <View
                style={[
                  styles.modalIcone,
                  modal?.tipo === "cancelar" && styles.modalIconeAlerta,
                ]}
              >
                {modal?.tipo === "cancelar" ? (
                  <AlertCircle size={29} color="#DC2626" />
                ) : (
                  <CalendarDays size={29} color="#2563EB" />
                )}
              </View>

              <Text style={styles.modalTitulo}>
                {consultaCancelamento
                  ? solicitacaoCancelamento ? "Solicitar cancelamento?" : "Cancelar consulta?"
                  : "Agendar consulta"}
              </Text>

              <Text style={styles.modalDescricao}>
                {consultaCancelamento
                  ? solicitacaoCancelamento
                    ? `Consulta com ${consultaCancelamento.medico} em ${formatarData(consultaCancelamento.data)} às ${consultaCancelamento.horario}. Ela continua confirmada até a clínica aprovar o cancelamento.`
                    : `Tem certeza que deseja cancelar sua consulta com ${consultaCancelamento.medico}, marcada para ${formatarData(consultaCancelamento.data)} às ${consultaCancelamento.horario}?`
                  : "Aqui você poderá iniciar um novo agendamento."}
              </Text>

              {solicitacaoCancelamento && (
                <View style={styles.modalMotivo}>
                  <Text style={styles.modalMotivoRotulo}>Motivo do cancelamento (opcional)</Text>
                  <TextInput
                    style={styles.modalMotivoInput}
                    accessibilityLabel="Motivo do cancelamento (opcional)"
                    placeholder="Descreva o motivo do pedido"
                    placeholderTextColor="#64748B"
                    value={motivoCancelamento}
                    onChangeText={setMotivoCancelamento}
                    editable={!cancelando}
                    multiline
                  />
                </View>
              )}

              {!!erroCancelamento && consultaCancelamento && (
                <Text style={styles.modalErro} accessibilityLiveRegion="polite">{erroCancelamento}</Text>
              )}

              {modal?.tipo === "cancelar" ? (
                <View style={styles.modalAcoes}>
                  <TouchableOpacity
                    style={styles.modalVoltarBotao}
                    onPress={fecharModal}
                    disabled={cancelando}
                  >
                    <Text style={styles.modalVoltarTexto}>
                      Voltar
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modalConfirmarCancelar}
                    onPress={confirmarCancelamento}
                    disabled={cancelando}
                  >
                    {cancelando ? (
                      <ActivityIndicator color="#FFFFFF" size="small" />
                    ) : (
                      <Text style={styles.modalConfirmarTexto}>{solicitacaoCancelamento ? "Enviar solicitação" : "Cancelar consulta"}</Text>
                    )}
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.modalEntendiBotao}
                  onPress={fecharModal}
                >
                  <Text style={styles.modalEntendiTexto}>
                    Entendi
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}
