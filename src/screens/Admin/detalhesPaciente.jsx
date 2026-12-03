import React, { memo, useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  Modal,
  StatusBar,
  Animated,
  Easing,
  AccessibilityInfo,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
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
  UserCheck,
  Pencil,
  Check,
  ClipboardList,
  History,
} from "lucide-react-native";

import styles, { cores } from "../../styles/Admin/detalhesPaciente";

/* ------------------------------------------------------------------ */
/* Dados fictícios (substituir pela API futuramente)                   */
/* As datas são relativas ao dia atual para manter a demonstração      */
/* sempre coerente.                                                    */
/* ------------------------------------------------------------------ */
function dataNoDia(dias, hora, minuto = 0) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  d.setHours(hora, minuto, 0, 0);
  return d;
}

const MEDICOS = {
  helena: {
    nome: "Dra. Helena Carvalho",
    especialidade: "Cardiologia",
    foto: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  rafael: {
    nome: "Dr. Rafael Menezes",
    especialidade: "Dermatologia",
    foto: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  camila: {
    nome: "Dra. Camila Torres",
    especialidade: "Ginecologia",
    foto: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  andre: {
    nome: "Dr. André Souza",
    especialidade: "Ortopedia",
    foto: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  lucas: {
    nome: "Dr. Lucas Ferraz",
    especialidade: "Oftalmologia",
    foto: null,
  },
  paulo: {
    nome: "Dr. Paulo Nogueira",
    especialidade: "Neurologia",
    foto: "https://randomuser.me/api/portraits/men/22.jpg",
  },
};

function consulta(id, chaveMedico, dias, hora, minuto, status) {
  return { id, ...MEDICOS[chaveMedico], inicio: dataNoDia(dias, hora, minuto), status };
}

const PACIENTE_MOCK = {
  id: "p01",
  nome: "Ana Beatriz Souza",
  email: "ana.souza@email.com",
  cpf: "312.458.907-21",
  telefone: "(16) 99812-3345",
  nascimento: new Date(1987, 2, 14),
  sexo: "Feminino",
  status: "ativo",
  foto: "https://randomuser.me/api/portraits/women/65.jpg",
  consultas: [
    // Próximas
    consulta("c01", "camila", 3, 9, 0, "pendente"),
    consulta("c02", "helena", 10, 14, 0, "confirmada"),
    // Histórico
    consulta("c03", "helena", -12, 9, 30, "concluida"),
    consulta("c04", "lucas", -30, 14, 0, "concluida"),
    consulta("c05", "rafael", -41, 11, 0, "cancelada"),
    consulta("c06", "camila", -55, 10, 0, "concluida"),
    consulta("c07", "helena", -78, 15, 30, "concluida"),
    consulta("c08", "andre", -92, 8, 30, "falta"),
    consulta("c09", "andre", -105, 9, 0, "concluida"),
    consulta("c10", "paulo", -130, 16, 0, "concluida"),
    consulta("c11", "lucas", -150, 13, 30, "cancelada"),
    consulta("c12", "rafael", -171, 10, 30, "concluida"),
    consulta("c13", "helena", -203, 11, 0, "concluida"),
    consulta("c14", "camila", -240, 14, 30, "concluida"),
  ],
};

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
  confirmada: { label: "Confirmada", fundo: cores.verdeSuave, texto: cores.verdeTexto, Icone: CheckCircle2 },
  concluida: { label: "Concluída", fundo: cores.primariaSuave, texto: cores.primariaEscura, Icone: CheckCheck },
  cancelada: { label: "Cancelada", fundo: cores.vermelhoSuave, texto: cores.vermelhoTexto, Icone: XCircle },
  falta: { label: "Falta", fundo: cores.cinzaSuave, texto: cores.cinzaTexto, Icone: UserX },
};

const STATUS_PROXIMAS = ["pendente", "confirmada"];

const FILTROS_HISTORICO = [
  { chave: "todas", label: "Todas" },
  { chave: "concluida", label: "Concluídas" },
  { chave: "cancelada", label: "Canceladas" },
  { chave: "falta", label: "Faltas" },
];

const TAMANHO_PAGINA = 4;

const TONS = {
  perigo: { cor: cores.vermelho, fundo: cores.vermelhoSuave },
  sucesso: { cor: cores.verde, fundo: cores.verdeSuave },
};

const ACOES_STATUS = {
  desativar: {
    tom: "perigo",
    Icone: UserX,
    titulo: "Desativar paciente?",
    descricao: (nome) => `O cadastro de ${nome} ficará inativo na clínica.`,
    itens: [
      "O paciente não poderá fazer novos agendamentos pelo aplicativo.",
      "O histórico de consultas continua preservado.",
      "Você pode reativar o cadastro quando quiser.",
    ],
    rotulo: "Desativar",
    aviso: "Paciente desativado",
    novoStatus: "inativo",
  },
  ativar: {
    tom: "sucesso",
    Icone: UserCheck,
    titulo: "Ativar paciente?",
    descricao: (nome) => `O cadastro de ${nome} voltará a ficar ativo na clínica.`,
    itens: [
      "O paciente poderá voltar a agendar consultas pelo aplicativo.",
      "O histórico de consultas continua preservado.",
    ],
    rotulo: "Ativar",
    aviso: "Paciente ativado",
    novoStatus: "ativo",
  },
};

/* ------------------------------------------------------------------ */
/* Funções auxiliares                                                  */
/* ------------------------------------------------------------------ */
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const MESES_EXTENSO = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];
const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const doisDigitos = (n) => String(n).padStart(2, "0");

function inicioDoDia(data) {
  const d = new Date(data);
  d.setHours(0, 0, 0, 0);
  return d;
}

function diferencaEmDias(data, agora) {
  return Math.round((inicioDoDia(data) - inicioDoDia(agora)) / 86400000);
}

function formatarHora(data) {
  return `${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`;
}

// Próximas consultas: "Hoje, 2 dez", "Amanhã, 3 dez", "Sex, 5 dez"
function formatarDataProxima(data, agora) {
  const diff = diferencaEmDias(data, agora);
  const base = `${data.getDate()} ${MESES[data.getMonth()]}`;
  if (diff === 0) return `Hoje, ${base}`;
  if (diff === 1) return `Amanhã, ${base}`;
  return `${DIAS[data.getDay()]}, ${base}`;
}

// Histórico: "12 nov 2026"
function formatarDataHistorico(data) {
  return `${data.getDate()} ${MESES[data.getMonth()]} ${data.getFullYear()}`;
}

function rotuloMes(data) {
  const texto = `${MESES_EXTENSO[data.getMonth()]} de ${data.getFullYear()}`;
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function calcularIdade(nascimento, agora) {
  let idade = agora.getFullYear() - nascimento.getFullYear();
  const mes = agora.getMonth() - nascimento.getMonth();
  if (mes < 0 || (mes === 0 && agora.getDate() < nascimento.getDate())) idade -= 1;
  return idade;
}

// 312.458.907-21 -> ***.458.907-**
function mascararCpf(cpf) {
  const partes = cpf.split(/[.-]/);
  if (partes.length < 4) return cpf;
  return `***.${partes[1]}.${partes[2]}-**`;
}

function iniciais(nome) {
  const partes = nome.replace(/^(Dr|Dra)\.?\s+/i, "").trim().split(" ");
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
  const [falhou, setFalhou] = useState(false);
  const medidas = { width: tamanho, height: tamanho, borderRadius: tamanho / 2 };

  if (!foto || falhou) {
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
      onError={() => setFalhou(true)}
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
  const data = historico
    ? formatarDataHistorico(consulta.inicio)
    : formatarDataProxima(consulta.inicio, agora);

  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <Avatar foto={consulta.foto} nome={consulta.nome} tamanho={46} />
        <View style={styles.cardInfo}>
          <Text style={styles.medicoNome} numberOfLines={1}>
            {consulta.nome}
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
            {formatarHora(consulta.inicio)}
          </Text>
        </View>
      </View>
    </View>
  );
});

function EstadoVazio({ Icone, titulo, texto }) {
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <Icone size={26} color={cores.primaria} strokeWidth={1.9} />
      </View>
      <Text style={styles.vazioTitulo}>{titulo}</Text>
      <Text style={styles.vazioTexto}>{texto}</Text>
    </View>
  );
}

/* Aviso rápido que confirma o resultado de uma ação */
function Aviso({ mensagem }) {
  const opacidade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacidade, { toValue: 1, duration: 180, useNativeDriver: true }).start();
  }, [opacidade]);

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        styles.aviso,
        {
          opacity: opacidade,
          transform: [
            { translateY: opacidade.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) },
          ],
        },
      ]}
    >
      <Check size={16} color="#FFFFFF" strokeWidth={3} />
      <Text style={styles.avisoTexto}>{mensagem}</Text>
    </Animated.View>
  );
}

/* Modal de confirmação reutilizável */
function ModalConfirmacao({
  visivel,
  Icone,
  tom = "perigo",
  titulo,
  descricao,
  itens = [],
  rotuloConfirmar = "Confirmar",
  rotuloVoltar = "Cancelar",
  onConfirmar,
  onFechar,
}) {
  const cor = TONS[tom];
  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      onRequestClose={onFechar}
      statusBarTranslucent
    >
      <View style={styles.confirmaOverlay}>
        <Pressable style={styles.overlayToque} onPress={onFechar} accessibilityLabel="Fechar" />
        <View style={styles.confirmaCard} accessibilityViewIsModal>
          {Icone && (
            <View style={[styles.confirmaIcone, { backgroundColor: cor.fundo }]}>
              <Icone size={26} color={cor.cor} strokeWidth={2.2} />
            </View>
          )}
          <Text style={styles.confirmaTitulo} accessibilityRole="header">
            {titulo}
          </Text>
          <Text style={styles.confirmaTexto}>{descricao}</Text>

          {itens.length > 0 && (
            <View style={styles.confirmaLista}>
              {itens.map((item) => (
                <View key={item} style={styles.confirmaItem}>
                  <View style={[styles.confirmaItemPonto, { backgroundColor: cor.cor }]} />
                  <Text style={styles.confirmaItemTexto}>{item}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.confirmaBotoes}>
            <Pressionavel
              style={[styles.confirmaBotao, styles.confirmaBotaoVoltar]}
              onPress={onFechar}
              accessibilityRole="button"
            >
              <Text style={styles.confirmaBotaoVoltarTexto}>{rotuloVoltar}</Text>
            </Pressionavel>
            <Pressionavel
              style={[styles.confirmaBotao, { backgroundColor: cor.cor }]}
              onPress={onConfirmar}
              accessibilityRole="button"
            >
              <Text style={styles.confirmaBotaoTexto} numberOfLines={1}>
                {rotuloConfirmar}
              </Text>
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
export default function PerfilPaciente({
  navigation,
  route,
  paciente: pacienteProp,
  onEditar = () => {}, // a tela de edição ainda não existe
}) {
  const paciente = pacienteProp || route?.params?.paciente || PACIENTE_MOCK;
  const agora = useMemo(() => new Date(), []);

  const [status, setStatus] = useState(paciente.status);
  const [filtro, setFiltro] = useState("todas");
  const [limite, setLimite] = useState(TAMANHO_PAGINA);
  // Guardamos a ação ao abrir o modal para o texto não mudar durante o fade de saída
  const [confirmacao, setConfirmacao] = useState({ visivel: false, acao: "desativar" });
  const [aviso, setAviso] = useState(null);
  const temporizadorAviso = useRef(null);

  useEffect(() => () => clearTimeout(temporizadorAviso.current), []);

  const { proximas, historico, resumo } = useMemo(() => {
    const todas = Array.isArray(paciente.consultas) ? paciente.consultas : [];
    const futuras = todas
      .filter((c) => c.inicio >= agora && STATUS_PROXIMAS.includes(c.status))
      .sort((a, b) => a.inicio - b.inicio);
    const anteriores = todas
      .filter((c) => !futuras.includes(c))
      .sort((a, b) => b.inicio - a.inicio); // mais recentes primeiro

    return {
      proximas: futuras,
      historico: anteriores,
      resumo: {
        total: todas.length,
        concluidas: todas.filter((c) => c.status === "concluida").length,
        proximas: futuras.length,
      },
    };
  }, [paciente, agora]);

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

  const mostrarAviso = (mensagem) => {
    clearTimeout(temporizadorAviso.current);
    setAviso({ id: Date.now(), mensagem });
    temporizadorAviso.current = setTimeout(() => setAviso(null), 2600);
  };

  const ativo = status === "ativo";
  const acaoAtual = ACOES_STATUS[confirmacao.acao];

  const abrirConfirmacao = () =>
    setConfirmacao({ visivel: true, acao: ativo ? "desativar" : "ativar" });

  const confirmarAcao = () => {
    setStatus(acaoAtual.novoStatus);
    setConfirmacao((atual) => ({ ...atual, visivel: false }));
    mostrarAviso(acaoAtual.aviso);
  };

  const editar = () => {
    onEditar(paciente);
    mostrarAviso("A edição do cadastro ainda não está disponível");
  };

  const voltar = () => {
    if (navigation?.canGoBack?.()) navigation.goBack();
  };

  // Cards do histórico agrupados por mês, do mais recente para o mais antigo
  const itensHistorico = [];
  let mesAnterior = null;
  visiveis.forEach((c) => {
    const chaveMes = `${c.inicio.getFullYear()}-${c.inicio.getMonth()}`;
    if (chaveMes !== mesAnterior) {
      itensHistorico.push(
        <Text key={`mes-${chaveMes}`} style={styles.mesTitulo} accessibilityRole="header">
          {rotuloMes(c.inicio)}
        </Text>
      );
      mesAnterior = chaveMes;
    }
    itensHistorico.push(<CartaoConsulta key={c.id} consulta={c} agora={agora} historico />);
  });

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
      >
        <View style={styles.limitador}>
          <View style={styles.bloco}>
            {/* Card de perfil */}
            <Entrada>
              <View style={styles.perfilCard}>
                <Avatar foto={paciente.foto} nome={paciente.nome} tamanho={84} />
                <Text style={styles.perfilNome}>{paciente.nome}</Text>
                <Text style={styles.perfilEmail} numberOfLines={1}>
                  {paciente.email}
                </Text>
                <SeloStatusPaciente status={status} />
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
                  <LinhaInfo Icone={Fingerprint} rotulo="CPF" valor={paciente.cpf ? mascararCpf(paciente.cpf) : undefined} />
                  <View style={styles.infoSeparador} />
                  <LinhaInfo Icone={Phone} rotulo="Telefone" valor={paciente.telefone} />
                  <View style={styles.infoSeparador} />
                  <LinhaInfo Icone={Mail} rotulo="E-mail" valor={paciente.email} />
                  <View style={styles.infoSeparador} />
                  <LinhaInfo
                    Icone={Cake}
                    rotulo="Data de nascimento"
                    valor={paciente.nascimento ? formatarDataHistorico(paciente.nascimento) : undefined}
                  />
                  <View style={styles.infoSeparador} />
                  <LinhaInfo
                    Icone={Hourglass}
                    rotulo="Idade"
                    valor={paciente.nascimento ? pluralizar(calcularIdade(paciente.nascimento, agora), "ano", "anos") : undefined}
                  />
                  <View style={styles.infoSeparador} />
                  <LinhaInfo Icone={UserRound} rotulo="Sexo" valor={paciente.sexo} />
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

            {/* Ações administrativas */}
            <View style={styles.secao}>
              <TituloSecao titulo="Ações administrativas" />
              <View style={styles.acoesCard}>
                <Pressionavel
                  style={[styles.botaoAcao, { backgroundColor: cores.primariaSuave }]}
                  onPress={editar}
                  accessibilityRole="button"
                  accessibilityLabel="Editar informações cadastrais"
                >
                  <Pencil size={18} color={cores.primaria} strokeWidth={2.3} />
                  <Text style={[styles.botaoAcaoTexto, { color: cores.primaria }]}>
                    Editar informações cadastrais
                  </Text>
                </Pressionavel>

                <Pressionavel
                  style={[
                    styles.botaoAcao,
                    { backgroundColor: ativo ? cores.vermelhoSuave : cores.verdeSuave },
                  ]}
                  onPress={abrirConfirmacao}
                  accessibilityRole="button"
                  accessibilityLabel={ativo ? "Desativar paciente" : "Ativar paciente"}
                >
                  {ativo ? (
                    <UserX size={18} color={cores.vermelhoTexto} strokeWidth={2.3} />
                  ) : (
                    <UserCheck size={18} color={cores.verdeTexto} strokeWidth={2.3} />
                  )}
                  <Text
                    style={[
                      styles.botaoAcaoTexto,
                      { color: ativo ? cores.vermelhoTexto : cores.verdeTexto },
                    ]}
                  >
                    {ativo ? "Desativar paciente" : "Ativar paciente"}
                  </Text>
                </Pressionavel>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {aviso && <Aviso key={aviso.id} mensagem={aviso.mensagem} />}

      <ModalConfirmacao
        visivel={confirmacao.visivel}
        Icone={acaoAtual.Icone}
        tom={acaoAtual.tom}
        titulo={acaoAtual.titulo}
        descricao={acaoAtual.descricao(paciente.nome)}
        itens={acaoAtual.itens}
        rotuloConfirmar={acaoAtual.rotulo}
        onConfirmar={confirmarAcao}
        onFechar={() => setConfirmacao((atual) => ({ ...atual, visivel: false }))}
      />
    </SafeAreaView>
  );
}