import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  StatusBar,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  SlidersHorizontal,
  X,
  Clock,
  CheckCircle2,
  XCircle,
  CalendarClock,
  CalendarX2,
  CalendarDays,
  Inbox,
  SearchX,
  ChevronRight,
  Check,
} from "lucide-react-native";

// Ajuste o caminho conforme a pasta onde você colocar o arquivo de estilos.
import styles, { cores } from "../../styles/user/minhasSolicitacoes";

/* ------------------------------------------------------------------ */
/* Dados mockados (substituir pela API futuramente)                    */
/* ------------------------------------------------------------------ */
const SOLICITACOES_MOCK = [
  {
    id: "SOL-0142",
    tipo: "reagendamento",
    status: "pendente",
    medico: "Dra. Helena Carvalho",
    especialidade: "Cardiologia",
    dataConsulta: "2026-12-02",
    horaConsulta: "09:30",
    novaData: "2026-12-09",
    novaHora: "14:00",
    enviadoEm: "2026-11-24T16:42",
    analisadoEm: null,
    motivo:
      "Tenho uma viagem de trabalho marcada para a semana da consulta e não consigo comparecer no horário original.",
    resposta: null,
  },
  {
    id: "SOL-0139",
    tipo: "cancelamento",
    status: "pendente",
    medico: "Dr. Rafael Menezes",
    especialidade: "Dermatologia",
    dataConsulta: "2026-12-04",
    horaConsulta: "11:00",
    novaData: null,
    novaHora: null,
    enviadoEm: "2026-11-23T10:15",
    analisadoEm: null,
    motivo:
      "Os sintomas que motivaram a consulta desapareceram e prefiro não ocupar o horário.",
    resposta: null,
  },
  {
    id: "SOL-0131",
    tipo: "reagendamento",
    status: "aprovada",
    medico: "Dra. Camila Torres",
    especialidade: "Ginecologia",
    dataConsulta: "2026-11-30",
    horaConsulta: "15:00",
    novaData: "2026-12-07",
    novaHora: "10:30",
    enviadoEm: "2026-11-20T09:05",
    analisadoEm: "2026-11-21T11:40",
    motivo: "Preciso acompanhar um familiar em um procedimento no dia original.",
    resposta: "Novo horário confirmado. Chegue com 15 minutos de antecedência.",
  },
  {
    id: "SOL-0127",
    tipo: "cancelamento",
    status: "aprovada",
    medico: "Dr. André Souza",
    especialidade: "Ortopedia",
    dataConsulta: "2026-11-27",
    horaConsulta: "08:00",
    novaData: null,
    novaHora: null,
    enviadoEm: "2026-11-18T14:30",
    analisadoEm: "2026-11-18T17:20",
    motivo: "Resolvi o problema com outro profissional da minha cidade.",
    resposta: null,
  },
  {
    id: "SOL-0120",
    tipo: "reagendamento",
    status: "recusada",
    medico: "Dr. Paulo Nogueira",
    especialidade: "Neurologia",
    dataConsulta: "2026-12-10",
    horaConsulta: "16:00",
    novaData: "2026-12-11",
    novaHora: "08:00",
    enviadoEm: "2026-11-15T19:10",
    analisadoEm: "2026-11-16T09:30",
    motivo: "Prefiro um horário pela manhã por causa da minha rotina de trabalho.",
    resposta:
      "Não há disponibilidade na agenda do médico no horário solicitado. Você pode enviar uma nova solicitação com outra data.",
  },
  {
    id: "SOL-0112",
    tipo: "cancelamento",
    status: "recusada",
    medico: "Dra. Beatriz Lima",
    especialidade: "Pediatria",
    dataConsulta: "2026-11-26",
    horaConsulta: "10:00",
    novaData: null,
    novaHora: null,
    enviadoEm: "2026-11-25T08:50",
    analisadoEm: "2026-11-25T09:30",
    motivo: "Meu filho está melhor e não precisaremos mais da consulta.",
    resposta:
      "Cancelamentos com menos de 24 horas de antecedência precisam ser combinados diretamente com a clínica.",
  },
  {
    id: "SOL-0105",
    tipo: "reagendamento",
    status: "aprovada",
    medico: "Dr. Lucas Ferraz",
    especialidade: "Oftalmologia",
    dataConsulta: "2026-11-12",
    horaConsulta: "13:30",
    novaData: "2026-11-19",
    novaHora: "13:30",
    enviadoEm: "2026-11-08T11:00",
    analisadoEm: "2026-11-09T10:15",
    motivo: "Estarei em exames médicos na data original.",
    resposta: null,
  },
];

/* ------------------------------------------------------------------ */
/* Configurações visuais                                               */
/* ------------------------------------------------------------------ */
const STATUS = {
  pendente: {
    label: "Pendente",
    plural: "Pendentes",
    cor: cores.ambar,
    fundo: cores.ambarSuave,
    texto: cores.ambarTexto,
    Icone: Clock,
  },
  aprovada: {
    label: "Aprovada",
    plural: "Aprovadas",
    cor: cores.verde,
    fundo: cores.verdeSuave,
    texto: cores.verdeTexto,
    Icone: CheckCircle2,
  },
  recusada: {
    label: "Recusada",
    plural: "Recusadas",
    cor: cores.vermelho,
    fundo: cores.vermelhoSuave,
    texto: cores.vermelhoTexto,
    Icone: XCircle,
  },
};

const TIPOS = {
  reagendamento: { label: "Reagendamento", Icone: CalendarClock },
  cancelamento: { label: "Cancelamento", Icone: CalendarX2 },
};

const FILTROS_STATUS = [
  { chave: "todas", label: "Todas" },
  { chave: "pendente", label: "Pendentes" },
  { chave: "aprovada", label: "Aprovadas" },
  { chave: "recusada", label: "Recusadas" },
];

const OPCOES_TIPO = [
  { valor: "todos", label: "Todos os tipos" },
  { valor: "reagendamento", label: "Reagendamentos" },
  { valor: "cancelamento", label: "Cancelamentos" },
];

const OPCOES_ORDEM = [
  { valor: "recentes", label: "Enviadas mais recentemente" },
  { valor: "antigas", label: "Enviadas há mais tempo" },
  { valor: "proximas", label: "Consulta mais próxima" },
];

const FILTROS_PADRAO = { tipo: "todos", ordem: "recentes" };

const ORDENADORES = {
  recentes: (a, b) => b.enviadoEm.localeCompare(a.enviadoEm),
  antigas: (a, b) => a.enviadoEm.localeCompare(b.enviadoEm),
  proximas: (a, b) =>
    `${a.dataConsulta}T${a.horaConsulta}`.localeCompare(
      `${b.dataConsulta}T${b.horaConsulta}`
    ),
};

const TITULO_ANALISE = {
  pendente: "Em análise pela administração",
  aprovada: "Aprovada pela administração",
  recusada: "Recusada pela administração",
};

/* ------------------------------------------------------------------ */
/* Funções auxiliares                                                  */
/* ------------------------------------------------------------------ */
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function formatarData(iso) {
  if (!iso) return "";
  const [ano, mes, dia] = iso.slice(0, 10).split("-");
  return `${parseInt(dia, 10)} ${MESES[parseInt(mes, 10) - 1]} ${ano}`;
}

function formatarDataHora(iso) {
  if (!iso) return "";
  return `${formatarData(iso)} às ${iso.slice(11, 16)}`;
}

function diaDaSemana(iso) {
  const [ano, mes, dia] = iso.slice(0, 10).split("-").map(Number);
  return DIAS[new Date(ano, mes - 1, dia).getDay()];
}

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function iniciais(nome) {
  const partes = nome.replace(/^(Dr|Dra)\.?\s+/i, "").split(" ");
  return `${partes[0]?.[0] || ""}${partes[1]?.[0] || ""}`.toUpperCase();
}

function mensagemStatus(item) {
  const reagendamento = item.tipo === "reagendamento";
  const original = `${formatarData(item.dataConsulta)} às ${item.horaConsulta}`;

  if (item.status === "pendente") {
    return {
      titulo: "Aguardando análise",
      texto: `Recebemos seu pedido de ${
        reagendamento ? "reagendamento" : "cancelamento"
      } e a administração da clínica está analisando. Você será avisado assim que houver uma resposta. Até lá, sua consulta continua marcada para ${original}.`,
    };
  }

  if (item.status === "aprovada") {
    return {
      titulo: "Solicitação aprovada",
      texto: reagendamento
        ? `Sua consulta foi reagendada para ${formatarData(item.novaData)} às ${item.novaHora}.`
        : "Sua consulta foi cancelada e o horário foi liberado na agenda do médico.",
    };
  }

  return {
    titulo: "Solicitação recusada",
    texto: `O ${
      reagendamento ? "reagendamento" : "cancelamento"
    } não foi aceito. Sua consulta continua marcada para ${original}.`,
  };
}

/* ------------------------------------------------------------------ */
/* Componentes reutilizáveis                                           */
/* ------------------------------------------------------------------ */
function Pressionavel({ style, children, ...props }) {
  return (
    <Pressable
      style={({ pressed }) => [style, pressed && styles.pressionado]}
      {...props}
    >
      {children}
    </Pressable>
  );
}

function SeloStatus({ status }) {
  const tema = STATUS[status];
  const Icone = tema.Icone;
  return (
    <View style={[styles.statusBadge, { backgroundColor: tema.fundo }]}>
      <Icone size={13} color={tema.texto} strokeWidth={2.5} />
      <Text style={[styles.statusBadgeTexto, { color: tema.texto }]}>{tema.label}</Text>
    </View>
  );
}

function EtiquetaTipo({ tipo }) {
  const Icone = TIPOS[tipo].Icone;
  return (
    <View style={styles.tipoTag}>
      <View style={styles.tipoTagIcone}>
        <Icone size={15} color={cores.primaria} strokeWidth={2.2} />
      </View>
      <Text style={styles.tipoTagTexto}>{TIPOS[tipo].label}</Text>
    </View>
  );
}

function BlocoMedico({ item }) {
  return (
    <View style={styles.medicoLinha}>
      <View style={styles.avatar}>
        <Text style={styles.avatarTexto}>{iniciais(item.medico)}</Text>
      </View>
      <View style={styles.medicoInfo}>
        <Text style={styles.medicoNome} numberOfLines={1}>
          {item.medico}
        </Text>
        <Text style={styles.medicoEspecialidade} numberOfLines={1}>
          {item.especialidade}
        </Text>
      </View>
    </View>
  );
}

function BlocoData({ rotulo, data, hora, destaque }) {
  return (
    <View style={[styles.blocoData, destaque && styles.blocoDataDestaque]}>
      <Text style={[styles.blocoDataRotulo, destaque && styles.blocoDataRotuloDestaque]}>
        {rotulo}
      </Text>
      <Text style={styles.blocoDataValor}>{formatarData(data)}</Text>
      <View style={styles.blocoDataHoraLinha}>
        <Clock size={13} color={destaque ? cores.primaria : cores.textoSuave} />
        <Text style={styles.blocoDataHora}>
          {diaDaSemana(data)}, {hora}
        </Text>
      </View>
    </View>
  );
}

function ComparacaoDatas({ item }) {
  return (
    <View style={styles.comparacao}>
      <BlocoData rotulo="Data original" data={item.dataConsulta} hora={item.horaConsulta} />
      <View style={styles.seta}>
        <ArrowRight size={15} color={cores.primaria} strokeWidth={2.5} />
      </View>
      <BlocoData
        rotulo="Data solicitada"
        data={item.novaData}
        hora={item.novaHora}
        destaque
      />
    </View>
  );
}

function ConsultaMarcada({ item }) {
  return (
    <View style={styles.consultaLinha}>
      <View style={styles.consultaItem}>
        <CalendarDays size={17} color={cores.primaria} />
        <Text style={styles.consultaTexto}>{formatarData(item.dataConsulta)}</Text>
      </View>
      <View style={styles.consultaItem}>
        <Clock size={17} color={cores.primaria} />
        <Text style={styles.consultaTexto}>{item.horaConsulta}</Text>
      </View>
    </View>
  );
}

function CartaoResumo({ chave, quantidade, ativo, onPress }) {
  const tema = STATUS[chave];
  const Icone = tema.Icone;
  return (
    <Pressionavel
      style={[
        styles.resumoCard,
        ativo && { borderColor: tema.cor, backgroundColor: tema.fundo },
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${quantidade} solicitações ${tema.plural.toLowerCase()}`}
    >
      <View style={[styles.resumoIcone, { backgroundColor: tema.fundo }]}>
        <Icone size={18} color={tema.texto} strokeWidth={2.3} />
      </View>
      <Text style={styles.resumoNumero}>{quantidade}</Text>
      <Text style={styles.resumoRotulo}>{tema.plural}</Text>
    </Pressionavel>
  );
}

function CartaoSolicitacao({ item, onDetalhes }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <EtiquetaTipo tipo={item.tipo} />
        <SeloStatus status={item.status} />
      </View>
      <Text style={styles.identificador}>{item.id}</Text>

      <BlocoMedico item={item} />

      {item.tipo === "reagendamento" ? (
        <ComparacaoDatas item={item} />
      ) : (
        <ConsultaMarcada item={item} />
      )}

      <View style={styles.cardRodape}>
        <Text style={styles.enviadoTexto} numberOfLines={1}>
          Enviada em {formatarData(item.enviadoEm)}
        </Text>
        <Pressionavel
          style={styles.botaoDetalhes}
          onPress={() => onDetalhes(item)}
          accessibilityRole="button"
          accessibilityLabel={`Ver detalhes da solicitação ${item.id}`}
        >
          <Text style={styles.botaoDetalhesTexto}>Ver detalhes</Text>
          <ChevronRight size={16} color={cores.primaria} strokeWidth={2.5} />
        </Pressionavel>
      </View>
    </View>
  );
}

function EstadoVazio({ semResultados, onLimpar }) {
  const Icone = semResultados ? SearchX : Inbox;
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <Icone size={36} color={cores.primaria} strokeWidth={1.8} />
      </View>
      <Text style={styles.vazioTitulo}>
        {semResultados ? "Nenhum resultado encontrado" : "Você ainda não fez solicitações"}
      </Text>
      <Text style={styles.vazioTexto}>
        {semResultados
          ? "Não encontramos solicitações com esses filtros. Tente buscar por outro médico ou especialidade."
          : "Quando você pedir o reagendamento ou o cancelamento de uma consulta, o acompanhamento aparecerá aqui."}
      </Text>
      {semResultados && (
        <Pressionavel style={styles.vazioBotao} onPress={onLimpar}>
          <Text style={styles.vazioBotaoTexto}>Limpar filtros</Text>
        </Pressionavel>
      )}
    </View>
  );
}

function LinhaDoTempo({ item }) {
  const tema = STATUS[item.status];
  const etapas = [
    {
      chave: "envio",
      titulo: "Solicitação enviada",
      detalhe: formatarDataHora(item.enviadoEm),
      cor: cores.primaria,
      Icone: Check,
    },
    {
      chave: "analise",
      titulo: TITULO_ANALISE[item.status],
      detalhe: item.analisadoEm
        ? formatarDataHora(item.analisadoEm)
        : "Aguardando resposta",
      cor: tema.cor,
      Icone: tema.Icone,
    },
  ];

  return (
    <View>
      {etapas.map((etapa, indice) => {
        const Icone = etapa.Icone;
        const ultima = indice === etapas.length - 1;
        return (
          <View key={etapa.chave} style={styles.etapa}>
            <View style={styles.etapaTrilho}>
              <View style={[styles.etapaPonto, { backgroundColor: etapa.cor }]}>
                <Icone size={14} color="#FFFFFF" strokeWidth={3} />
              </View>
              {!ultima && <View style={styles.etapaLinha} />}
            </View>
            <View style={[styles.etapaTexto, ultima && styles.etapaTextoUltima]}>
              <Text style={styles.etapaTitulo}>{etapa.titulo}</Text>
              <Text style={styles.etapaDetalhe}>{etapa.detalhe}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

/* Bottom sheet genérico: usado nos filtros e nos detalhes */
function FolhaInferior({ visivel, titulo, onFechar, children, rodape }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal
      visible={visivel}
      transparent
      animationType="slide"
      onRequestClose={onFechar}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <Pressable
          style={styles.overlayToque}
          onPress={onFechar}
          accessibilityLabel="Fechar"
        />
        <View style={styles.folha}>
          <View style={styles.folhaAlca} />
          <View style={styles.folhaCabecalho}>
            <Text style={styles.folhaTitulo}>{titulo}</Text>
            <Pressionavel
              style={styles.folhaFechar}
              onPress={onFechar}
              accessibilityRole="button"
              accessibilityLabel="Fechar"
            >
              <X size={18} color={cores.textoSecundario} />
            </Pressionavel>
          </View>

          <ScrollView
            style={styles.folhaCorpo}
            contentContainerStyle={styles.folhaCorpoConteudo}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>

          {rodape ? (
            <View style={[styles.folhaRodape, { paddingBottom: Math.max(insets.bottom, 16) }]}>
              {rodape}
            </View>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

function ModalDetalhes({ visivel, item, onFechar }) {
  if (!item) return null;
  const tema = STATUS[item.status];
  const Icone = tema.Icone;
  const mensagem = mensagemStatus(item);

  return (
    <FolhaInferior
      visivel={visivel}
      titulo="Detalhes da solicitação"
      onFechar={onFechar}
      rodape={
        <Pressionavel style={styles.botaoPrimario} onPress={onFechar}>
          <Text style={styles.botaoPrimarioTexto}>Fechar</Text>
        </Pressionavel>
      }
    >
      <View style={styles.detalheTopo}>
        <EtiquetaTipo tipo={item.tipo} />
        <SeloStatus status={item.status} />
      </View>
      <Text style={styles.detalheId}>{item.id}</Text>

      <View style={[styles.mensagemStatus, { backgroundColor: tema.fundo }]}>
        <View style={[styles.mensagemStatusIcone, { backgroundColor: tema.cor }]}>
          <Icone size={18} color="#FFFFFF" strokeWidth={2.5} />
        </View>
        <View style={styles.mensagemStatusConteudo}>
          <Text style={[styles.mensagemStatusTitulo, { color: tema.texto }]}>
            {mensagem.titulo}
          </Text>
          <Text style={styles.mensagemStatusTexto}>{mensagem.texto}</Text>
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Consulta</Text>
        <View style={styles.caixa}>
          <View style={[styles.medicoLinha, { marginTop: 0 }]}>
            <View style={styles.avatar}>
              <Text style={styles.avatarTexto}>{iniciais(item.medico)}</Text>
            </View>
            <View style={styles.medicoInfo}>
              <Text style={styles.medicoNome}>{item.medico}</Text>
              <Text style={styles.medicoEspecialidade}>{item.especialidade}</Text>
            </View>
          </View>

          {item.tipo === "reagendamento" ? (
            <ComparacaoDatas item={item} />
          ) : (
            <ConsultaMarcada item={item} />
          )}
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Motivo informado</Text>
        <View style={styles.caixa}>
          <Text style={styles.caixaTexto}>{item.motivo}</Text>
        </View>
      </View>

      {item.resposta ? (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Resposta da administração</Text>
          <View style={styles.caixa}>
            <Text style={styles.caixaTexto}>{item.resposta}</Text>
          </View>
        </View>
      ) : null}

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Acompanhamento</Text>
        <LinhaDoTempo item={item} />
      </View>
    </FolhaInferior>
  );
}

function GrupoOpcoes({ titulo, opcoes, valor, onSelecionar }) {
  return (
    <View style={styles.grupoOpcoes}>
      <Text style={styles.grupoTitulo}>{titulo}</Text>
      {opcoes.map((opcao) => {
        const ativa = opcao.valor === valor;
        return (
          <Pressionavel
            key={opcao.valor}
            style={[styles.opcao, ativa && styles.opcaoAtiva]}
            onPress={() => onSelecionar(opcao.valor)}
            accessibilityRole="radio"
            accessibilityState={{ selected: ativa }}
          >
            <View style={styles.opcaoEsquerda}>
              <Text style={[styles.opcaoTexto, ativa && styles.opcaoTextoAtivo]}>
                {opcao.label}
              </Text>
            </View>
            <View style={[styles.radio, ativa && styles.radioAtivo]}>
              {ativa && <Check size={13} color="#FFFFFF" strokeWidth={3.5} />}
            </View>
          </Pressionavel>
        );
      })}
    </View>
  );
}

function ModalFiltros({ visivel, valores, onFechar, onAplicar }) {
  const [rascunho, setRascunho] = useState(valores);

  // Sempre que o modal abre, parte dos filtros atualmente aplicados
  useEffect(() => {
    if (visivel) setRascunho(valores);
  }, [visivel, valores]);

  return (
    <FolhaInferior
      visivel={visivel}
      titulo="Filtros"
      onFechar={onFechar}
      rodape={
        <>
          <Pressionavel
            style={styles.botaoSecundario}
            onPress={() => setRascunho(FILTROS_PADRAO)}
          >
            <Text style={styles.botaoSecundarioTexto}>Limpar</Text>
          </Pressionavel>
          <Pressionavel style={styles.botaoPrimario} onPress={() => onAplicar(rascunho)}>
            <Text style={styles.botaoPrimarioTexto}>Aplicar filtros</Text>
          </Pressionavel>
        </>
      }
    >
      <GrupoOpcoes
        titulo="Tipo de solicitação"
        opcoes={OPCOES_TIPO}
        valor={rascunho.tipo}
        onSelecionar={(tipo) => setRascunho((atual) => ({ ...atual, tipo }))}
      />
      <GrupoOpcoes
        titulo="Ordenar por"
        opcoes={OPCOES_ORDEM}
        valor={rascunho.ordem}
        onSelecionar={(ordem) => setRascunho((atual) => ({ ...atual, ordem }))}
      />
    </FolhaInferior>
  );
}

/* ------------------------------------------------------------------ */
/* Tela                                                                */
/* ------------------------------------------------------------------ */
export default function MinhasSolicitacoes({ navigation, solicitacoes = SOLICITACOES_MOCK }) {
  const [busca, setBusca] = useState("");
  const [statusFiltro, setStatusFiltro] = useState("todas");
  const [filtros, setFiltros] = useState(FILTROS_PADRAO);
  const [filtrosAberto, setFiltrosAberto] = useState(false);
  // Mantém o item mesmo após fechar, para a animação de saída não "piscar"
  const [detalhe, setDetalhe] = useState({ visivel: false, item: null });

  const contadores = useMemo(
    () => ({
      pendente: solicitacoes.filter((s) => s.status === "pendente").length,
      aprovada: solicitacoes.filter((s) => s.status === "aprovada").length,
      recusada: solicitacoes.filter((s) => s.status === "recusada").length,
    }),
    [solicitacoes]
  );

  const lista = useMemo(() => {
    const termo = normalizar(busca.trim());
    return solicitacoes
      .filter((s) => {
        if (statusFiltro !== "todas" && s.status !== statusFiltro) return false;
        if (filtros.tipo !== "todos" && s.tipo !== filtros.tipo) return false;
        if (termo && !normalizar(`${s.medico} ${s.especialidade}`).includes(termo)) {
          return false;
        }
        return true;
      })
      .sort(ORDENADORES[filtros.ordem]);
  }, [solicitacoes, busca, statusFiltro, filtros]);

  const filtrosAtivos =
    (filtros.tipo !== "todos" ? 1 : 0) + (filtros.ordem !== "recentes" ? 1 : 0);
  const haFiltros =
    busca.trim() !== "" || statusFiltro !== "todas" || filtros.tipo !== "todos";

  const limparTudo = () => {
    setBusca("");
    setStatusFiltro("todas");
    setFiltros(FILTROS_PADRAO);
  };

  const alternarStatus = (chave) =>
    setStatusFiltro((atual) => (atual === chave ? "todas" : chave));

  const voltar = () => {
    if (navigation?.canGoBack?.()) navigation.goBack();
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
            <Text style={styles.titulo}>Minhas Solicitações</Text>
            <Text style={styles.subtitulo}>
              Acompanhe seus pedidos de reagendamento e cancelamento
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollConteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.limitador}>
          {/* Resumo clicável */}
          <View style={styles.resumoLinha}>
            {["pendente", "aprovada", "recusada"].map((chave) => (
              <CartaoResumo
                key={chave}
                chave={chave}
                quantidade={contadores[chave]}
                ativo={statusFiltro === chave}
                onPress={() => alternarStatus(chave)}
              />
            ))}
          </View>

          {/* Busca + filtros adicionais */}
          <View style={styles.buscaLinha}>
            <View style={styles.buscaCampo}>
              <Search size={19} color={cores.textoSuave} />
              <TextInput
                style={styles.buscaInput}
                value={busca}
                onChangeText={setBusca}
                placeholder="Buscar por médico ou especialidade"
                placeholderTextColor={cores.textoSuave}
                returnKeyType="search"
                autoCorrect={false}
              />
              {busca.length > 0 && (
                <Pressionavel
                  style={styles.buscaLimpar}
                  onPress={() => setBusca("")}
                  accessibilityLabel="Limpar busca"
                >
                  <X size={14} color={cores.textoSecundario} />
                </Pressionavel>
              )}
            </View>

            <Pressionavel
              style={[styles.botaoFiltro, filtrosAtivos > 0 && styles.botaoFiltroAtivo]}
              onPress={() => setFiltrosAberto(true)}
              accessibilityRole="button"
              accessibilityLabel="Abrir filtros"
            >
              <SlidersHorizontal
                size={20}
                color={filtrosAtivos > 0 ? cores.primaria : cores.textoSecundario}
              />
              {filtrosAtivos > 0 && (
                <View style={styles.botaoFiltroBadge}>
                  <Text style={styles.botaoFiltroBadgeTexto}>{filtrosAtivos}</Text>
                </View>
              )}
            </Pressionavel>
          </View>
        </View>

        {/* Filtros horizontais por status */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsConteudo}
          keyboardShouldPersistTaps="handled"
        >
          {FILTROS_STATUS.map((f) => {
            const ativo = statusFiltro === f.chave;
            return (
              <Pressionavel
                key={f.chave}
                style={[styles.chip, ativo && styles.chipAtivo]}
                onPress={() => setStatusFiltro(f.chave)}
                accessibilityRole="button"
                accessibilityState={{ selected: ativo }}
              >
                <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>
                  {f.label}
                </Text>
              </Pressionavel>
            );
          })}
        </ScrollView>

        <View style={styles.limitador}>
          {lista.length > 0 && (
            <View style={styles.resultadosLinha}>
              <Text style={styles.resultadosTexto}>
                {lista.length} {lista.length === 1 ? "solicitação" : "solicitações"}
              </Text>
              {haFiltros && (
                <Pressionavel onPress={limparTudo}>
                  <Text style={styles.resultadosLimpar}>Limpar filtros</Text>
                </Pressionavel>
              )}
            </View>
          )}

          {lista.length > 0 ? (
            <View style={styles.lista}>
              {lista.map((item) => (
                <CartaoSolicitacao
                  key={item.id}
                  item={item}
                  onDetalhes={(selecionado) => setDetalhe({ visivel: true, item: selecionado })}
                />
              ))}
            </View>
          ) : (
            <EstadoVazio semResultados={solicitacoes.length > 0} onLimpar={limparTudo} />
          )}
        </View>
      </ScrollView>

      <ModalFiltros
        visivel={filtrosAberto}
        valores={filtros}
        onFechar={() => setFiltrosAberto(false)}
        onAplicar={(novos) => {
          setFiltros(novos);
          setFiltrosAberto(false);
        }}
      />

      <ModalDetalhes
        visivel={detalhe.visivel}
        item={detalhe.item}
        onFechar={() => setDetalhe((atual) => ({ ...atual, visivel: false }))}
      />
    </SafeAreaView>
  );
}