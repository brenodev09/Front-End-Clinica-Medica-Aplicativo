import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  Modal,
  RefreshControl,
  StatusBar,
  Animated,
  Easing,
  AccessibilityInfo,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  CircleAlert,
  Phone,
  Mail,
  Cake,
  Hourglass,
  UserRound,
  Fingerprint,
  CalendarDays,
  CalendarClock,
  CalendarX,
  Clock,
  CheckCircle2,
  CheckCheck,
  XCircle,
  UserX,
  ClipboardList,
  History,
} from "lucide-react-native";

import styles, { cores } from "../../styles/Admin/detalhesPaciente";
import { consultarPerfilPaciente, desativarPaciente } from "../../services/pacientes";
import { urlFotoMedico } from "../../services/medicos";
import { hojeNaClinica } from "../../utils/datasAgendamento";
import { mascaraTelefone, OPCOES_SEXO } from "../../utils/formularios";

/* ------------------------------------------------------------------ */
/* Configurações                                                       */
/* ------------------------------------------------------------------ */
const STATUS_PACIENTE = {
  ativo: { label: "Ativo", cor: cores.verde, fundo: cores.verdeSuave, texto: cores.verdeTexto },
  inativo: { label: "Inativo", cor: cores.cinza, fundo: cores.cinzaSuave, texto: cores.cinzaTexto },
};

// Mesmas cores usadas nas telas de consultas do painel
const STATUS_CONSULTA = {
  pendente: { label: "Pendente", fundo: cores.ambarSuave, texto: cores.ambarTexto, Icone: Clock },
  agendado: { label: "Confirmada", fundo: cores.verdeSuave, texto: cores.verdeTexto, Icone: CheckCircle2 },
  concluido: { label: "Concluída", fundo: cores.primariaSuave, texto: cores.primariaEscura, Icone: CheckCheck },
  cancelado: { label: "Cancelada", fundo: cores.vermelhoSuave, texto: cores.vermelhoTexto, Icone: XCircle },
  faltou: { label: "Falta", fundo: cores.cinzaSuave, texto: cores.cinzaTexto, Icone: UserX },
};

const FILTROS_HISTORICO = [
  { chave: "todas", label: "Todas" },
  { chave: "concluido", label: "Concluídas" },
  { chave: "cancelado", label: "Canceladas" },
  { chave: "faltou", label: "Faltas" },
];

const TAMANHO_PAGINA = 4;

/* ------------------------------------------------------------------ */
/* Funções auxiliares                                                  */
/* ------------------------------------------------------------------ */
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const MESES_EXTENSO = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];
const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function dataCalendario(dataISO) {
  // UTC representa o dia do calendário, sem converter o horário da clínica.
  const data = new Date(`${dataISO}T00:00:00Z`);
  return Number.isNaN(data.getTime()) ? null : data;
}

// Próximas consultas: "Hoje, 2 dez", "Amanhã, 3 dez", "Sex, 5 dez"
function formatarDataProxima(data, agora) {
  const diff = (data - agora) / 86400000;
  const base = `${data.getUTCDate()} ${MESES[data.getUTCMonth()]}`;
  if (diff === 0) return `Hoje, ${base}`;
  if (diff === 1) return `Amanhã, ${base}`;
  return `${DIAS[data.getUTCDay()]}, ${base}`;
}

// Histórico: "12 nov 2026"
function formatarDataHistorico(data) {
  return `${data.getUTCDate()} ${MESES[data.getUTCMonth()]} ${data.getUTCFullYear()}`;
}

function rotuloMes(data) {
  const texto = `${MESES_EXTENSO[data.getUTCMonth()]} de ${data.getUTCFullYear()}`;
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function calcularIdade(nascimento, agora) {
  let idade = agora.getUTCFullYear() - nascimento.getUTCFullYear();
  const mes = agora.getUTCMonth() - nascimento.getUTCMonth();
  if (mes < 0 || (mes === 0 && agora.getUTCDate() < nascimento.getUTCDate())) idade -= 1;
  return idade;
}

function iniciais(nome) {
  const partes = nome.replace(/^(Dr|Dra)\.?\s+/i, "").trim().split(/\s+/);
  const primeira = partes[0]?.[0] || "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return `${primeira}${ultima}`.toUpperCase();
}

function pluralizar(quantidade, singular, plural) {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`;
}

/* ------------------------------------------------------------------ */
/* Componentes reutilizáveis                                           */
/* ------------------------------------------------------------------ */
// Feedback suave ao toque: leve redução de opacidade e escala
function Pressionavel({ style, children, ...props }) {
  return (
    <Pressable style={({ pressed }) => [style, pressed && styles.pressionado]} {...props}>
      {children}
    </Pressable>
  );
}

// Entrada suave (fade + deslize). Respeita a opção "reduzir movimento" do sistema.
function Entrada({ atraso = 0, children }) {
  const progresso = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let ativo = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((reduzir) => {
        if (!ativo) return;
        if (reduzir) {
          progresso.setValue(1);
          return;
        }
        Animated.timing(progresso, {
          toValue: 1,
          duration: 320,
          delay: atraso,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }).start();
      })
      .catch(() => progresso.setValue(1));
    return () => {
      ativo = false;
    };
  }, [progresso, atraso]);

  return (
    <Animated.View
      style={{
        opacity: progresso,
        transform: [
          { translateY: progresso.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}

/* Foto; sem foto (ou se falhar), mostra as iniciais */
function Avatar({ foto, nome, tamanho = 48 }) {
  const [fotoComErro, setFotoComErro] = useState(null);
  const medidas = { width: tamanho, height: tamanho, borderRadius: tamanho / 2 };

  if (!foto || foto === fotoComErro) {
    return (
      <View style={[styles.avatar, medidas]}>
        <Text style={[styles.avatarTexto, { fontSize: tamanho * 0.34 }]}>{iniciais(nome)}</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: foto }}
      style={[styles.avatar, medidas]}
      onError={() => setFotoComErro(foto)}
      accessibilityIgnoresInvertColors
    />
  );
}

function TituloSecao({ titulo, contagem }) {
  return (
    <View style={styles.secaoCabecalho}>
      <Text style={styles.secaoTitulo} accessibilityRole="header">
        {titulo}
      </Text>
      {contagem !== undefined && (
        <View style={styles.secaoContagem}>
          <Text style={styles.secaoContagemTexto}>{contagem}</Text>
        </View>
      )}
    </View>
  );
}

function SeloStatusPaciente({ status }) {
  const tema = STATUS_PACIENTE[status];
  return (
    <View
      style={[styles.selo, { backgroundColor: tema.fundo }]}
      accessible
      accessibilityLiveRegion="polite"
      accessibilityLabel={`Status do paciente: ${tema.label}`}
    >
      <View style={[styles.seloPonto, { backgroundColor: tema.cor }]} />
      <Text style={[styles.seloTexto, { color: tema.texto }]}>{tema.label}</Text>
    </View>
  );
}

function Indicador({ Icone, valor, rotulo }) {
  return (
    <View style={styles.indicador} accessible accessibilityLabel={`${rotulo}: ${valor}`}>
      <View style={styles.indicadorIcone}>
        <Icone size={18} color={cores.primaria} strokeWidth={2.2} />
      </View>
      <Text style={styles.indicadorNumero}>{valor}</Text>
      <Text style={styles.indicadorRotulo}>{rotulo}</Text>
    </View>
  );
}

function LinhaInfo({ Icone, rotulo, valor }) {
  const texto = valor || "Não informado";
  return (
    <View style={styles.infoLinha} accessible accessibilityLabel={`${rotulo}: ${texto}`}>
      <View style={styles.infoIcone}>
        <Icone size={18} color={cores.primaria} />
      </View>
      <View style={styles.infoTextos}>
        <Text style={styles.infoRotulo}>{rotulo}</Text>
        <Text style={styles.infoValor} numberOfLines={1}>
          {texto}
        </Text>
      </View>
    </View>
  );
}

const CartaoConsulta = memo(function CartaoConsulta({ consulta, agora, historico }) {
  const tema = STATUS_CONSULTA[consulta.status];
  const Icone = tema.Icone;
  const inicio = dataCalendario(consulta.data_local);
  const data = historico
    ? formatarDataHistorico(inicio)
    : formatarDataProxima(inicio, agora);

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <Avatar foto={urlFotoMedico(consulta.foto_medico)} nome={consulta.nome_medico} tamanho={46} />
        <View style={styles.cardInfo}>
          <Text style={styles.medicoNome} numberOfLines={1}>
            {consulta.nome_medico}
          </Text>
          <Text style={styles.medicoEspecialidade} numberOfLines={1}>
            {consulta.especialidade}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: tema.fundo }]}>
          <Icone size={13} color={tema.texto} strokeWidth={2.5} />
          <Text style={[styles.statusBadgeTexto, { color: tema.texto }]}>{tema.label}</Text>
        </View>
      </View>

      <View style={styles.cardRodape}>
        <View style={styles.cardRodapeItem}>
          <CalendarDays size={16} color={cores.primaria} />
          <Text style={styles.cardRodapeTexto} numberOfLines={1}>
            {data}
          </Text>
        </View>
        <View style={styles.cardRodapeItem}>
          <Clock size={16} color={cores.primaria} />
          <Text style={styles.cardRodapeTexto} numberOfLines={1}>
            {consulta.horario}
          </Text>
        </View>
      </View>
    </View>
  );
});

function EstadoVazio({ Icone, titulo, texto, onTentarNovamente }) {
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <Icone size={26} color={cores.primaria} strokeWidth={1.9} />
      </View>
      <Text style={styles.vazioTitulo}>{titulo}</Text>
      <Text style={styles.vazioTexto}>{texto}</Text>
      {onTentarNovamente && (
        <Pressionavel
          style={[styles.botaoMais, { alignSelf: "stretch" }]}
          onPress={onTentarNovamente}
          accessibilityRole="button"
        >
          <Text style={styles.botaoMaisTexto}>Tentar novamente</Text>
        </Pressionavel>
      )}
    </View>
  );
}

function ConfirmacaoDesativacao({ nome, enviando, erro, onFechar, onConfirmar }) {
  return (
    <Modal visible transparent animationType="fade" onRequestClose={onFechar} statusBarTranslucent>
      <View style={styles.confirmaOverlay}>
        <Pressable
          style={styles.overlayToque}
          onPress={onFechar}
          disabled={enviando}
          accessibilityLabel="Fechar confirmação"
          accessibilityRole="button"
        />
        <View style={styles.confirmaCard} accessibilityViewIsModal>
          <View style={[styles.confirmaIcone, { backgroundColor: cores.vermelhoSuave }]}>
            <UserX size={26} color={cores.vermelhoTexto} strokeWidth={2.2} />
          </View>
          <Text style={styles.confirmaTitulo} accessibilityRole="header">Desativar paciente?</Text>
          <Text style={styles.confirmaTexto}>
            {nome} perderá o acesso à conta. O cadastro e os agendamentos serão preservados.
          </Text>
          {erro && (
            <Text style={[styles.confirmaTexto, { color: cores.vermelhoTexto }]} accessibilityRole="alert">
              {erro}
            </Text>
          )}
          <View style={styles.confirmaBotoes}>
            <Pressionavel
              style={[styles.confirmaBotao, styles.confirmaBotaoVoltar]}
              onPress={onFechar}
              disabled={enviando}
              accessibilityRole="button"
              accessibilityState={{ disabled: enviando }}
            >
              <Text style={styles.confirmaBotaoVoltarTexto}>Cancelar</Text>
            </Pressionavel>
            <Pressionavel
              style={[styles.confirmaBotao, { backgroundColor: cores.vermelho }]}
              onPress={onConfirmar}
              disabled={enviando}
              accessibilityRole="button"
              accessibilityState={{ disabled: enviando, busy: enviando }}
            >
              <Text style={styles.confirmaBotaoTexto}>{enviando ? "Desativando…" : "Desativar"}</Text>
            </Pressionavel>
          </View>
        </View>
      </View>
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/* Tela                                                                */
/* ------------------------------------------------------------------ */
export default function PerfilPaciente({ navigation, route }) {
  const pacienteId = route?.params?.pacienteId;
  const idValido = /^[1-9]\d*$/.test(String(pacienteId)) && Number(pacienteId) <= 2147483647;
  const requisicao = useRef(null);
  const desativacaoEmCurso = useRef(null);
  const [estado, setEstado] = useState(null);
  const [confirmacao, setConfirmacao] = useState(null);

  const carregarPerfil = useCallback(async (atualizando = false) => {
    if (!idValido || requisicao.current || desativacaoEmCurso.current === pacienteId) return;

    const controller = new AbortController();
    const { signal } = controller;
    requisicao.current = controller;
    setEstado((anterior) => ({
      pacienteId,
      dados: anterior?.pacienteId === pacienteId ? anterior.dados : null,
      atualizando,
    }));

    try {
      const dados = await consultarPerfilPaciente(pacienteId, { signal });
      if (!signal.aborted) setEstado({ pacienteId, dados });
    } catch (error) {
      if (signal.aborted) return;
      const status = error.response?.status;
      setEstado((anterior) => ({
        pacienteId,
        dados: [400, 401, 403, 404].includes(status) ? null : anterior?.dados,
        naoEncontrado: status === 404,
        erro: status !== 404,
      }));
    } finally {
      if (requisicao.current === controller) requisicao.current = null;
    }
  }, [idValido, pacienteId]);

  useFocusEffect(useCallback(() => {
    carregarPerfil();
    return () => {
      requisicao.current?.abort();
      requisicao.current = null;
    };
  }, [carregarPerfil]));

  const atual = estado?.pacienteId === pacienteId ? estado : null;
  const confirmacaoAtual = confirmacao?.pacienteId === pacienteId ? confirmacao : null;
  const naoEncontrado = !idValido || atual?.naoEncontrado;
  const carregando = idValido && !atual?.dados && !atual?.erro && !naoEncontrado;
  const voltar = () => {
    if (navigation.canGoBack()) navigation.goBack();
  };

  const fecharConfirmacao = () => {
    if (!desativacaoEmCurso.current) setConfirmacao(null);
  };

  const confirmarDesativacao = async () => {
    if (desativacaoEmCurso.current || atual?.dados?.paciente.status !== "ativo") return;

    desativacaoEmCurso.current = pacienteId;
    setConfirmacao({ pacienteId, enviando: true });
    requisicao.current?.abort();
    requisicao.current = null;
    setEstado((anterior) => ({ ...anterior, atualizando: false }));

    try {
      await desativarPaciente(pacienteId);
      setEstado((anterior) => {
        if (anterior?.pacienteId !== pacienteId || !anterior.dados) return anterior;
        const { dados } = anterior;
        return { ...anterior, dados: { ...dados, paciente: { ...dados.paciente, status: "inativo" } } };
      });
      setConfirmacao(null);
    } catch (error) {
      const erro = error.response?.status === 404
        ? "Paciente não encontrado."
        : "Não foi possível desativar o paciente. Tente novamente.";
      setConfirmacao({ pacienteId, enviando: false, erro });
    } finally {
      desativacaoEmCurso.current = null;
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />

      <View style={styles.limitador}>
        <View style={styles.cabecalho}>
          <Pressionavel
            style={styles.botaoVoltar}
            onPress={voltar}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <ArrowLeft size={20} color={cores.texto} strokeWidth={2.4} />
          </Pressionavel>
          <View style={styles.cabecalhoTextos}>
            <Text style={styles.titulo} accessibilityRole="header">
              Perfil do paciente
            </Text>
            <Text style={styles.subtitulo}>Informações e histórico do paciente</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
        refreshControl={
          idValido ? (
            <RefreshControl
              refreshing={atual?.atualizando ?? false}
              onRefresh={() => carregarPerfil(true)}
              tintColor={cores.primaria}
              colors={[cores.primaria]}
            />
          ) : undefined
        }
      >
        {(naoEncontrado || atual?.erro || carregando) && (
          <View style={[styles.limitador, styles.bloco]}>
            {naoEncontrado && (
              <EstadoVazio
                Icone={UserRound}
                titulo="Paciente não encontrado"
                texto="Volte ao gerenciamento de pacientes e selecione um cadastro."
              />
            )}
            {atual?.erro && (
              <EstadoVazio
                Icone={CircleAlert}
                titulo="Não foi possível carregar o perfil"
                texto="Tente novamente para atualizar os dados do paciente."
                onTentarNovamente={() => carregarPerfil(true)}
              />
            )}
            {carregando && (
              <View style={styles.vazio}>
                <ActivityIndicator color={cores.primaria} accessibilityLabel="Carregando perfil do paciente" />
              </View>
            )}
          </View>
        )}
        {atual?.dados && (
          <ConteudoPerfilPaciente
            key={pacienteId}
            dados={atual.dados}
            onDesativar={() => setConfirmacao({ pacienteId, enviando: false })}
          />
        )}
      </ScrollView>
      {confirmacaoAtual && atual?.dados?.paciente.status === "ativo" && (
        <ConfirmacaoDesativacao
          nome={atual.dados.paciente.nome}
          enviando={confirmacaoAtual.enviando}
          erro={confirmacaoAtual.erro}
          onFechar={fecharConfirmacao}
          onConfirmar={confirmarDesativacao}
        />
      )}
    </SafeAreaView>
  );
}

function ConteudoPerfilPaciente({ dados: { paciente, proximas, historico, indicadores: resumo }, onDesativar }) {
  const hoje = hojeNaClinica();
  const agora = useMemo(() => dataCalendario(hoje), [hoje]);
  const nascimento = dataCalendario(paciente.data_nascimento);
  const idade = nascimento && nascimento <= agora ? calcularIdade(nascimento, agora) : null;
  const sexo = OPCOES_SEXO.find(({ valor }) => valor === paciente.sexo)?.rotulo;
  const ativo = paciente.status === "ativo";
  const [filtro, setFiltro] = useState("todas");
  const [limite, setLimite] = useState(TAMANHO_PAGINA);

  const historicoFiltrado = useMemo(
    () => (filtro === "todas" ? historico : historico.filter((c) => c.status === filtro)),
    [historico, filtro]
  );
  const visiveis = historicoFiltrado.slice(0, limite);
  const restantes = historicoFiltrado.length - visiveis.length;

  const selecionarFiltro = (chave) => {
    setFiltro(chave);
    setLimite(TAMANHO_PAGINA);
  };

  // Cards do histórico agrupados por mês, do mais recente para o mais antigo.
  const itensHistorico = [];
  let mesAnterior = null;
  visiveis.forEach((consulta) => {
    const chaveMes = consulta.data_local.slice(0, 7);
    if (chaveMes !== mesAnterior) {
      itensHistorico.push(
        <Text key={`mes-${chaveMes}`} style={styles.mesTitulo} accessibilityRole="header">
          {rotuloMes(dataCalendario(consulta.data_local))}
        </Text>
      );
      mesAnterior = chaveMes;
    }
    itensHistorico.push(<CartaoConsulta key={consulta.id} consulta={consulta} historico />);
  });

  return (
    <View style={styles.limitador}>
      <View style={styles.bloco}>
        {/* Card de perfil */}
        <Entrada>
          <View style={styles.perfilCard}>
            <Avatar foto={paciente.foto_perfil} nome={paciente.nome} tamanho={84} />
            <Text style={styles.perfilNome}>{paciente.nome}</Text>
            <Text style={styles.perfilEmail} numberOfLines={1}>
              {paciente.email}
            </Text>
            <SeloStatusPaciente status={paciente.status} />
          </View>
        </Entrada>

        {/* Indicadores */}
        <Entrada atraso={60}>
          <View style={styles.indicadores}>
            <Indicador Icone={ClipboardList} valor={resumo.total} rotulo="Consultas" />
            <Indicador Icone={CheckCheck} valor={resumo.concluidas} rotulo="Concluídas" />
            <Indicador Icone={CalendarClock} valor={resumo.proximas} rotulo="Próximas" />
          </View>
        </Entrada>

        {/* Informações pessoais */}
        <Entrada atraso={120}>
          <View style={styles.secao}>
            <TituloSecao titulo="Informações pessoais" />
            <View style={styles.infoCard}>
              <LinhaInfo Icone={Fingerprint} rotulo="CPF" valor={paciente.cpf} />
              <View style={styles.infoSeparador} />
              <LinhaInfo Icone={Phone} rotulo="Telefone" valor={mascaraTelefone(paciente.telefone)} />
              <View style={styles.infoSeparador} />
              <LinhaInfo Icone={Mail} rotulo="E-mail" valor={paciente.email} />
              <View style={styles.infoSeparador} />
              <LinhaInfo
                Icone={Cake}
                rotulo="Data de nascimento"
                valor={nascimento ? formatarDataHistorico(nascimento) : undefined}
              />
              <View style={styles.infoSeparador} />
              <LinhaInfo
                Icone={Hourglass}
                rotulo="Idade"
                valor={idade !== null ? pluralizar(idade, "ano", "anos") : undefined}
              />
              <View style={styles.infoSeparador} />
              <LinhaInfo Icone={UserRound} rotulo="Sexo" valor={sexo} />
            </View>
          </View>
        </Entrada>

        {/* Próximas consultas */}
        <Entrada atraso={180}>
          <View style={styles.secao}>
            <TituloSecao titulo="Próximas consultas" contagem={proximas.length} />
            {proximas.length > 0 ? (
              <View style={styles.lista}>
                {proximas.map((c) => (
                  <CartaoConsulta key={c.id} consulta={c} agora={agora} />
                ))}
              </View>
            ) : (
              <EstadoVazio
                Icone={CalendarX}
                titulo="Nenhuma consulta agendada"
                texto="Este paciente não tem consultas futuras no momento."
              />
            )}
          </View>
        </Entrada>

        {/* Histórico */}
        <Entrada atraso={240}>
          <View style={styles.secao}>
            <TituloSecao titulo="Histórico de consultas" contagem={historico.length} />
          </View>
        </Entrada>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsConteudo}
      >
        {FILTROS_HISTORICO.map((f) => {
          const selecionado = filtro === f.chave;
          return (
            <Pressionavel
              key={f.chave}
              style={[styles.chip, selecionado && styles.chipAtivo]}
              onPress={() => selecionarFiltro(f.chave)}
              accessibilityRole="button"
              accessibilityState={{ selected: selecionado }}
              accessibilityLabel={`Filtrar histórico: ${f.label}`}
            >
              <Text style={[styles.chipTexto, selecionado && styles.chipTextoAtivo]}>
                {f.label}
              </Text>
            </Pressionavel>
          );
        })}
      </ScrollView>

      <View style={styles.bloco}>
        {historicoFiltrado.length > 0 ? (
          <>
            <View style={styles.lista}>{itensHistorico}</View>
            {restantes > 0 && (
              <Pressionavel
                style={styles.botaoMais}
                onPress={() => setLimite((atual) => atual + TAMANHO_PAGINA)}
                accessibilityRole="button"
              >
                <Text style={styles.botaoMaisTexto}>
                  Mostrar mais {Math.min(restantes, TAMANHO_PAGINA)}{" "}
                  {restantes === 1 ? "consulta" : "consultas"}
                </Text>
              </Pressionavel>
            )}
          </>
        ) : (
          <EstadoVazio
            Icone={History}
            titulo={historico.length === 0 ? "Sem histórico de consultas" : "Nenhuma consulta neste filtro"}
            texto={
              historico.length === 0
                ? "As consultas anteriores do paciente aparecerão aqui."
                : "Tente outro status para ver mais consultas."
            }
          />
        )}

        {ativo && (
          <View style={styles.secao}>
            <TituloSecao titulo="Ações administrativas" />
            <Pressionavel
              style={[styles.botaoAcao, { backgroundColor: cores.vermelhoSuave }]}
              onPress={onDesativar}
              accessibilityRole="button"
            >
              <UserX size={18} color={cores.vermelhoTexto} strokeWidth={2.3} />
              <Text style={[styles.botaoAcaoTexto, { color: cores.vermelhoTexto }]}>
                Desativar paciente
              </Text>
            </Pressionavel>
          </View>
        )}
      </View>
    </View>
  );
}
