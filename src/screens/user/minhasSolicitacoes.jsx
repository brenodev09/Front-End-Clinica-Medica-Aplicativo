import AvatarMedicoPaciente from "../../components/AvatarMedicoPaciente";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
  Platform,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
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
  AlertCircle,
  RefreshCw,
} from "lucide-react-native";

import { useAuth } from "../../context/authContext";
import { buscarSolicitacoesAgendamento, ROTULOS_TIPO_SOLICITACAO } from "../../services/solicitacoesAgendamento";
import styles, { cores } from "../../styles/user/minhasSolicitacoes";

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
  reagendamento: { label: ROTULOS_TIPO_SOLICITACAO.reagendamento, Icone: CalendarClock },
  cancelamento: { label: ROTULOS_TIPO_SOLICITACAO.cancelamento, Icone: CalendarX2 },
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
const LISTA_VAZIA = [];

const ORDENADORES = {
  recentes: (a, b) => (b.enviadoEm?.instante ?? -Infinity) - (a.enviadoEm?.instante ?? -Infinity),
  antigas: (a, b) => (a.enviadoEm?.instante ?? Infinity) - (b.enviadoEm?.instante ?? Infinity),
  proximas: (a, b, agora) => {
    if (!a.consultaAtual || !b.consultaAtual) return Number(!a.consultaAtual) - Number(!b.consultaAtual);
    const inicioA = a.consultaAtual.instante;
    const inicioB = b.consultaAtual.instante;
    const passouA = inicioA < agora;
    const passouB = inicioB < agora;
    if (passouA !== passouB) return passouA ? 1 : -1;
    return passouA ? inicioB - inicioA : inicioA - inicioB;
  },
};

const TITULO_ANALISE = {
  pendente: "Aguardando análise da clínica",
  aprovada: "Aprovada pela administração",
  recusada: "Recusada pela administração",
};

/* ------------------------------------------------------------------ */
/* Funções auxiliares                                                  */
/* ------------------------------------------------------------------ */
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const doisDigitos = (valor) => String(valor).padStart(2, "0");

function separarDataHora(valor) {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}/.test(valor)) return null;
  const texto = valor.replace(" ", "T");
  const instante = Date.parse(texto);
  if (!Number.isFinite(instante)) return null;

  if (/(?:Z|[+-]\d{2}:?\d{2})$/.test(texto)) {
    const local = new Date(instante);
    const data = [local.getFullYear(), doisDigitos(local.getMonth() + 1), doisDigitos(local.getDate())].join("-");
    const hora = [local.getHours(), local.getMinutes(), local.getSeconds()].map(doisDigitos).join(":");
    return { data, hora, instante };
  }

  return { data: texto.slice(0, 10), hora: texto.slice(11, 19), instante };
}

function formatarHora(hora) {
  return hora?.endsWith(":00") && hora.length === 8 ? hora.slice(0, 5) : hora;
}

function adaptarSolicitacao(item) {
  if (!item?.id || !Object.hasOwn(STATUS, item.status) || !Object.hasOwn(TIPOS, item.tipo)) {
    throw new Error("Solicitação inválida na resposta do servidor.");
  }

  return {
    id: item.id,
    tipo: item.tipo,
    status: item.status,
    medico: item.nome_medico,
    foto: item.foto_medico,
    especialidade: item.especialidade,
    consultaOriginal: separarDataHora(item.data_hora_inicio_original),
    consultaAtual: separarDataHora(item.data_hora_inicio),
    novaData: item.nova_data,
    novaHora: item.novo_horario,
    enviadoEm: separarDataHora(item.solicitado_em),
    analisadoEm: separarDataHora(item.analisado_em),
    motivo: item.motivo,
    motivoRecusa: item.motivo_recusa?.trim(),
  };
}

function formatarData(iso) {
  if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "Data indisponível";
  const [ano, mes, dia] = iso.split("-");
  const nomeMes = MESES[Number(mes) - 1];
  return nomeMes ? `${Number(dia)} ${nomeMes} ${ano}` : "Data indisponível";
}

function formatarDataHora(valor) {
  return valor ? `${formatarData(valor.data)} às ${formatarHora(valor.hora)}` : "Data e horário indisponíveis";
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
  const partes = (nome || "").replace(/^(Dr|Dra)\.?\s+/i, "").split(" ");
  return `${partes[0]?.[0] || ""}${partes[1]?.[0] || ""}`.toUpperCase();
}

function mensagemStatus(item) {
  const reagendamento = item.tipo === "reagendamento";

  if (item.status === "pendente") {
    return {
      titulo: "Aguardando análise",
      texto: `Recebemos seu pedido de ${
        reagendamento ? "reagendamento" : "cancelamento"
      } e ele aguarda análise da clínica.`,
    };
  }

  if (item.status === "aprovada") {
    return {
      titulo: "Solicitação aprovada",
      texto: reagendamento
        ? item.novaData && item.novaHora
          ? `A clínica aprovou o horário solicitado de ${formatarDataHora({ data: item.novaData, hora: item.novaHora })}.`
          : "A clínica aprovou o pedido de reagendamento."
        : "A clínica aprovou o pedido e cancelou a consulta.",
    };
  }

  return {
    titulo: "Solicitação recusada",
    texto: `O ${
      reagendamento ? "reagendamento" : "cancelamento"
    } foi recusado pela clínica.`,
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
      <AvatarMedicoPaciente foto={item.foto} style={styles.avatar}>
        <Text style={styles.avatarTexto}>{iniciais(item.medico)}</Text>
      </AvatarMedicoPaciente>
      <View style={styles.medicoInfo}>
        <Text style={styles.medicoNome} numberOfLines={1}>
          {item.medico || "Médico não informado"}
        </Text>
        <Text style={styles.medicoEspecialidade} numberOfLines={1}>
          {item.especialidade || "Especialidade não informada"}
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
      <Text style={styles.blocoDataValor}>{data ? formatarData(data) : "Indisponível"}</Text>
      {!!(data && hora) && (
        <View style={styles.blocoDataHoraLinha}>
          <Clock size={13} color={destaque ? cores.primaria : cores.textoSuave} />
          <Text style={styles.blocoDataHora}>
            {diaDaSemana(data)}, {formatarHora(hora)}
          </Text>
        </View>
      )}
    </View>
  );
}

function ComparacaoDatas({ item }) {
  return (
    <View style={styles.comparacao}>
      <BlocoData
        rotulo="Horário original"
        data={item.consultaOriginal?.data}
        hora={item.consultaOriginal?.hora}
      />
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

function ConsultaMarcada({ consulta, rotulo }) {
  return (
    <View style={styles.consultaBloco}>
      <Text style={styles.blocoDataRotulo}>{rotulo}</Text>
      <View style={styles.consultaLinha}>
        <View style={styles.consultaItem}>
          <CalendarDays size={17} color={cores.primaria} />
          <Text style={styles.consultaTexto}>{formatarData(consulta?.data)}</Text>
        </View>
        <View style={styles.consultaItem}>
          <Clock size={17} color={cores.primaria} />
          <Text style={styles.consultaTexto}>{formatarHora(consulta?.hora) ?? "Horário indisponível"}</Text>
        </View>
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
      <Text style={styles.identificador}>#{item.id}</Text>

      <BlocoMedico item={item} />

      {item.tipo === "reagendamento" ? (
        <ComparacaoDatas item={item} />
      ) : (
        <ConsultaMarcada consulta={item.consultaOriginal} rotulo="Horário original" />
      )}

      <View style={styles.cardRodape}>
        <Text style={styles.enviadoTexto} numberOfLines={1}>
          {item.enviadoEm ? `Enviada em ${formatarData(item.enviadoEm.data)}` : "Data de envio indisponível"}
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
        : item.status === "pendente" ? "Aguardando resposta" : "Data da análise indisponível",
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
      <Text style={styles.detalheId}>#{item.id}</Text>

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
            <AvatarMedicoPaciente foto={item.foto} style={styles.avatar}>
              <Text style={styles.avatarTexto}>{iniciais(item.medico)}</Text>
            </AvatarMedicoPaciente>
            <View style={styles.medicoInfo}>
              <Text style={styles.medicoNome}>{item.medico || "Médico não informado"}</Text>
              <Text style={styles.medicoEspecialidade}>{item.especialidade || "Especialidade não informada"}</Text>
            </View>
          </View>

          {item.tipo === "reagendamento" ? (
            <ComparacaoDatas item={item} />
          ) : (
            <ConsultaMarcada consulta={item.consultaOriginal} rotulo="Horário original" />
          )}
          <ConsultaMarcada consulta={item.consultaAtual} rotulo="Horário registrado na consulta" />
        </View>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Motivo informado</Text>
        <View style={styles.caixa}>
          <Text style={styles.caixaTexto}>{item.motivo || "Nenhum motivo informado."}</Text>
        </View>
      </View>

      {item.status === "recusada" && (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Motivo da recusa</Text>
          <View style={styles.caixa}>
            <Text style={styles.caixaTexto}>{item.motivoRecusa || "Justificativa não registrada."}</Text>
          </View>
        </View>
      )}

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
export default function MinhasSolicitacoes({ navigation }) {
  const { token, carregando: carregandoAuth } = useAuth();
  const [dados, setDados] = useState(null);
  const [falha, setFalha] = useState(null);
  const [atualizando, setAtualizando] = useState(false);
  const requisicao = useRef(null);
  const [busca, setBusca] = useState("");
  const [statusFiltro, setStatusFiltro] = useState("todas");
  const [filtros, setFiltros] = useState(FILTROS_PADRAO);
  const [filtrosAberto, setFiltrosAberto] = useState(false);
  const [detalhe, setDetalhe] = useState({ visivel: false, id: null });

  const carregarSolicitacoes = useCallback(async (refresh = false) => {
    if (carregandoAuth || !token) return;

    requisicao.current?.abort();
    const controller = new AbortController();
    requisicao.current = controller;
    setAtualizando(refresh);
    setFalha(null);

    try {
      const data = await buscarSolicitacoesAgendamento(controller.signal);
      if (controller.signal.aborted) return;
      setDados({ token, itens: data.map(adaptarSolicitacao) });
    } catch (erro) {
      if (!controller.signal.aborted) {
        setFalha({ token, mensagem: erro.response?.data?.erro || "Não foi possível carregar suas solicitações." });
      }
    } finally {
      if (requisicao.current === controller) {
        requisicao.current = null;
        if (!controller.signal.aborted) setAtualizando(false);
      }
    }
  }, [carregandoAuth, token]);

  useFocusEffect(useCallback(() => {
    carregarSolicitacoes();
    return () => requisicao.current?.abort();
  }, [carregarSolicitacoes]));

  const dadosAtuais = !carregandoAuth && token && dados?.token === token ? dados : null;
  const solicitacoes = dadosAtuais?.itens ?? LISTA_VAZIA;
  const erroApi = falha && falha.token === token ? falha.mensagem : "";
  const erro = carregandoAuth ? "" : token ? erroApi : "Faça login para visualizar suas solicitações.";
  const carregando = carregandoAuth || (!dadosAtuais && !erro);
  const itemDetalhe = solicitacoes.find((item) => item.id === detalhe.id);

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
    const agora = Date.now();
    return solicitacoes
      .filter((s) => {
        if (statusFiltro !== "todas" && s.status !== statusFiltro) return false;
        if (filtros.tipo !== "todos" && s.tipo !== filtros.tipo) return false;
        if (termo && !normalizar(`${s.medico ?? ""} ${s.especialidade ?? ""}`).includes(termo)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => ORDENADORES[filtros.ordem](a, b, agora));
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
          {Platform.OS === "web" && (
            <Pressionavel
              style={[styles.botaoVoltar, styles.botaoAtualizar]}
              onPress={() => carregarSolicitacoes(true)}
              disabled={carregando || atualizando || !token}
              accessibilityRole="button"
              accessibilityLabel="Atualizar solicitações"
            >
              {atualizando ? <ActivityIndicator size="small" color={cores.primaria} /> : <RefreshCw size={18} color={cores.primaria} />}
            </Pressionavel>
          )}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollConteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={() => carregarSolicitacoes(true)}
            colors={[cores.primaria]}
            tintColor={cores.primaria}
          />
        }
      >
        <View style={styles.limitador}>
          {/* Resumo clicável */}
          {dadosAtuais && (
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
          )}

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
          {carregando && (
            <View style={styles.vazio}>
              <ActivityIndicator size="large" color={cores.primaria} />
              <Text style={styles.vazioTexto} accessibilityLiveRegion="polite">Carregando solicitações...</Text>
            </View>
          )}

          {!!erro && (
            <View style={styles.vazio}>
              <View style={styles.vazioIcone}><AlertCircle size={30} color={cores.vermelhoTexto} /></View>
              <Text style={styles.vazioTexto} accessibilityLiveRegion="polite">{erro}</Text>
              {token && (
                <Pressionavel style={styles.vazioBotao} onPress={() => carregarSolicitacoes()} accessibilityRole="button">
                  <Text style={styles.vazioBotaoTexto}>Tentar novamente</Text>
                </Pressionavel>
              )}
            </View>
          )}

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
                  onDetalhes={(selecionado) => setDetalhe({ visivel: true, id: selecionado.id })}
                />
              ))}
            </View>
          ) : !carregando && !erro && (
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
        visivel={detalhe.visivel && !!itemDetalhe}
        item={itemDetalhe}
        onFechar={() => setDetalhe((atual) => ({ ...atual, visivel: false }))}
      />
    </SafeAreaView>
  );
}
