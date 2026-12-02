import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Image,
  StatusBar,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Check,
  Search,
  X,
  Stethoscope,
  UserRound,
  CalendarClock,
  CalendarCheck,
  HeartPulse,
} from "lucide-react-native";

import { useEspecialidadesAtivas } from "../../hooks/useEspecialidadesAtivas";
import { useProximasDisponibilidades } from "../../hooks/useProximasDisponibilidades";
import CartaoDisponibilidade from "../../components/Agendamento/CartaoDisponibilidade";
import ModalEspecialidades from "../../components/ModalEspecialidades";
import SelecionarMedicoModal from "../../components/SelecionarMedicoModal/SelecionarMedicoModal";
import { api } from "../../services/api";
import { obterIconeEspecialidade } from "../../utils/iconsEspecialidades";
import styles, { cores } from "../../styles/user/centralAgendamento";

const FORMAS_DE_AGENDAR = [
  {
    chave: "especialidade",
    titulo: "Por especialidade",
    descricao: "Escolha a área médica de que precisa",
    Icone: Stethoscope,
  },
  {
    chave: "medico",
    titulo: "Por médico",
    descricao: "Agende com o profissional de sua preferência",
    Icone: UserRound,
  },
];

const FILTROS_DIA = [
  { chave: "todos", label: "Todos" },
  { chave: "hoje", label: "Hoje" },
  { chave: "amanha", label: "Amanhã" },
  { chave: "semana", label: "Esta semana" },
];

const TODAS_ESPECIALIDADES = { id: null, nome: "Todas as especialidades" };

function Pressionavel({ style, children, ...props }) {
  return (
    <Pressable style={({ pressed }) => [style, pressed && styles.pressionado]} {...props}>
      {children}
    </Pressable>
  );
}

function TituloSecao({ titulo, acao, onAcao }) {
  return (
    <View style={styles.secaoCabecalho}>
      <Text style={styles.secaoTitulo}>{titulo}</Text>
      {acao ? (
        <Pressionavel onPress={onAcao} accessibilityRole="button">
          <Text style={styles.secaoAcao}>{acao}</Text>
        </Pressionavel>
      ) : null}
    </View>
  );
}

/* Ilustração do banner feita só com Views e ícones, sem imagens externas */
function IlustracaoAgenda() {
  return (
    <View style={styles.ilustracao}>
      <View style={styles.ilustracaoFundo} />
      <View style={styles.ilustracaoCartao}>
        <View style={styles.ilustracaoCartaoTopo}>
          <CalendarCheck size={22} color={cores.primaria} strokeWidth={2.2} />
        </View>
        <View style={styles.ilustracaoLinha} />
        <View style={[styles.ilustracaoLinha, styles.ilustracaoLinhaCurta]} />
      </View>
      <View style={styles.ilustracaoSelo}>
        <HeartPulse size={18} color="#FFFFFF" strokeWidth={2.4} />
      </View>
    </View>
  );
}

function Banner() {
  return (
    <View style={styles.banner}>
      <View style={styles.bannerCirculoGrande} />
      <View style={styles.bannerCirculoPequeno} />

      <View style={styles.bannerTextos}>
        <Text style={styles.bannerTitulo}>Cuide da sua saúde com tranquilidade</Text>
        <Text style={styles.bannerTexto}>
          Escolha o médico e o horário que melhor se encaixam na sua rotina.
        </Text>
      </View>

      <IlustracaoAgenda />
    </View>
  );
}

function CartaoOpcao({ item, onPress, ladoALado }) {
  const Icone = item.Icone;
  return (
    <Pressionavel
      style={[styles.opcao, ladoALado && styles.opcaoLadoALado]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={item.titulo}
    >
      <View style={styles.opcaoIcone}>
        <Icone size={22} color={cores.primaria} strokeWidth={2.1} />
      </View>
      <View style={styles.opcaoTextos}>
        <Text style={styles.opcaoTitulo}>{item.titulo}</Text>
        <Text style={styles.opcaoDescricao} numberOfLines={2}>
          {item.descricao}
        </Text>
      </View>
      <View style={styles.opcaoSeta}>
        <ChevronRight size={18} color={cores.primaria} strokeWidth={2.5} />
      </View>
    </Pressionavel>
  );
}

function ItemEspecialidade({ item, onPress }) {
  const imagem = item.imagem ? api.getUri({ url: item.imagem }) : null;
  const [imagemComErro, setImagemComErro] = useState(null);
  const Icone = obterIconeEspecialidade(item.nome) || Stethoscope;

  return (
    <Pressionavel
      style={styles.especialidade}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={item.nome}
    >
      <View style={styles.especialidadeIcone}>
        {imagem && imagem !== imagemComErro ? (
          <Image
            source={{ uri: imagem }}
            style={styles.especialidadeImagem}
            onError={() => setImagemComErro(imagem)}
          />
        ) : (
          <Icone size={26} color={cores.primaria} strokeWidth={2} />
        )}
      </View>
      <Text style={styles.especialidadeNome} numberOfLines={1}>
        {item.nome}
      </Text>
    </Pressionavel>
  );
}

function EstadoVazioHorarios() {
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <CalendarClock size={28} color={cores.primaria} strokeWidth={1.9} />
      </View>
      <Text style={styles.vazioTitulo}>Sem horários para os filtros selecionados</Text>
      <Text style={styles.vazioTexto}>Escolha outro período ou especialidade.</Text>
    </View>
  );
}

function SeletorEspecialidade({ especialidades, selecionada, onSelecionar, carregando, erro }) {
  const [aberto, setAberto] = useState(false);
  const Icone = obterIconeEspecialidade(selecionada.nome) || Stethoscope;
  const Seta = aberto ? ChevronUp : ChevronDown;

  return (
    <View style={styles.filtroEspecialidade}>
      <Pressionavel
        style={styles.filtroEspecialidadeCampo}
        onPress={() => setAberto((valor) => !valor)}
        accessibilityRole="button"
        accessibilityLabel={`Filtrar por especialidade. ${selecionada.nome}`}
        accessibilityState={{ expanded: aberto }}
      >
        <View style={styles.filtroEspecialidadeIcone}>
          <Icone size={19} color={cores.primaria} />
        </View>
        <Text style={styles.filtroEspecialidadeTexto}>{selecionada.nome}</Text>
        <Seta size={19} color={cores.primaria} />
      </Pressionavel>

      {aberto && (
        <View style={styles.filtroEspecialidadeLista}>
          {[TODAS_ESPECIALIDADES, ...especialidades].map((opcao) => {
            const ativa = opcao.id === selecionada.id;
            return (
              <Pressionavel
                key={opcao.id ?? "todas"}
                style={[styles.filtroEspecialidadeOpcao, ativa && styles.filtroEspecialidadeOpcaoAtiva]}
                accessibilityRole="button"
                accessibilityState={{ selected: ativa }}
                onPress={() => {
                  onSelecionar(opcao.id);
                  setAberto(false);
                }}
              >
                <Text style={styles.filtroEspecialidadeTexto}>{opcao.nome}</Text>
                {ativa && <Check size={17} color={cores.primaria} />}
              </Pressionavel>
            );
          })}
          {carregando ? (
            <ActivityIndicator style={styles.filtroEspecialidadeEstado} color={cores.primaria} accessibilityLabel="Carregando especialidades" />
          ) : erro ? (
            <Text style={styles.filtroEspecialidadeEstado} accessibilityLiveRegion="polite">
              Não foi possível atualizar as especialidades.
            </Text>
          ) : especialidades.length === 0 ? (
            <Text style={styles.filtroEspecialidadeEstado}>Nenhuma especialidade ativa no momento.</Text>
          ) : null}
        </View>
      )}
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Tela                                                                */
/* ------------------------------------------------------------------ */
export default function CentralAgendamento({ navigation }) {
  const { width } = useWindowDimensions();
  const opcoesLadoALado = width >= 640;
  const { especialidades, catalogo, carregando, erro } = useEspecialidadesAtivas();
  const [modalEspecialidadesAberto, setModalEspecialidadesAberto] = useState(false);
  const [modalMedicosAberto, setModalMedicosAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const [filtroDia, setFiltroDia] = useState("todos");
  const [especialidadeId, setEspecialidadeId] = useState(null);
  const especialidadeSelecionada = especialidades.find(({ id }) => id === especialidadeId) ?? TODAS_ESPECIALIDADES;
  const {
    grupos,
    carregando: carregandoHorarios,
    erro: erroHorarios,
    tentarNovamente,
  } = useProximasDisponibilidades({ periodo: filtroDia, especialidadeId: especialidadeSelecionada.id, limite: 3 });
  const voltar = () => {
    if (navigation?.canGoBack?.()) navigation.goBack();
  };

  const abrirListaEspecialidades = () => setModalEspecialidadesAberto(true);
  const acoesAgendamento = {
    especialidade: abrirListaEspecialidades,
    medico: () => setModalMedicosAberto(true),
  };

  const agendarComMedico = (medico, especialidade) => {
    navigation.navigate("AgendarConsulta", { medico, especialidade });
  };

  const agendarHorario = ({ medico, especialidade, data }, horario) => {
    navigation.navigate("AgendarConsulta", {
      medico,
      especialidade,
      dataInicial: data,
      horarioInicial: horario,
    });
  };

  const abrirMedicosEspecialidade = ({ id, nome, descricao, imagem }) => {
    navigation.navigate("MedicosEspecialidade", {
      especialidade: { id, nome, descricao, imagem },
    });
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
            <Text style={styles.titulo}>Agendar consulta</Text>
            <Text style={styles.subtitulo}>Encontre o médico e o horário ideais</Text>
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
          <View style={styles.bloco}>
            <Banner />
          </View>

          {/* Busca */}
          <View style={styles.buscaCampo}>
            <Search size={19} color={cores.textoSuave} />
            <TextInput
              style={styles.buscaInput}
              value={busca}
              onChangeText={setBusca}
              placeholder="Buscar médico ou especialidade"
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

          {/* Como deseja agendar? */}
          <TituloSecao titulo="Como deseja agendar?" />
          <View style={[styles.opcoes, opcoesLadoALado && styles.opcoesLadoALado]}>
            {FORMAS_DE_AGENDAR.map((item) => (
              <CartaoOpcao
                key={item.chave}
                ladoALado={opcoesLadoALado}
                item={item}
                onPress={acoesAgendamento[item.chave]}
              />
            ))}
          </View>

          {/* Especialidades */}
          <TituloSecao titulo="Especialidades" acao="Ver todas" onAcao={abrirListaEspecialidades} />
        </View>

        {carregando ? (
          <ActivityIndicator color={cores.primaria} accessibilityLabel="Carregando especialidades" />
        ) : erro || especialidades.length === 0 ? (
          <View style={styles.limitador}>
            <Text style={styles.especialidadesEstado} accessibilityLiveRegion="polite">
              {erro
                ? "Não foi possível carregar as especialidades."
                : "Nenhuma especialidade disponível no momento."}
            </Text>
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.especialidadesConteudo}
          >
            {especialidades.map((item) => (
              <ItemEspecialidade
                key={item.id}
                item={item}
                onPress={() => abrirMedicosEspecialidade(item)}
              />
            ))}
          </ScrollView>
        )}

        <View style={styles.limitador}>
          {/* Próximos horários */}
          <TituloSecao titulo="Próximos horários disponíveis" />
          <SeletorEspecialidade
            especialidades={especialidades}
            selecionada={especialidadeSelecionada}
            onSelecionar={setEspecialidadeId}
            carregando={carregando}
            erro={erro}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsConteudo}
        >
          {FILTROS_DIA.map((f) => {
            const ativo = filtroDia === f.chave;
            return (
              <Pressionavel
                key={f.chave}
                style={[styles.chip, ativo && styles.chipAtivo]}
                onPress={() => setFiltroDia(f.chave)}
                accessibilityRole="button"
                accessibilityState={{ selected: ativo }}
              >
                <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>{f.label}</Text>
              </Pressionavel>
            );
          })}
        </ScrollView>

        <View style={styles.limitador}>
          {carregandoHorarios ? (
            <ActivityIndicator color={cores.primaria} accessibilityLabel="Carregando horários disponíveis" />
          ) : erroHorarios ? (
            <View style={styles.vazio}>
              <Text style={styles.vazioTitulo} accessibilityLiveRegion="polite">
                Não foi possível carregar os horários.
              </Text>
              <Pressionavel accessibilityRole="button" onPress={tentarNovamente}>
                <Text style={styles.secaoAcao}>Tentar novamente</Text>
              </Pressionavel>
            </View>
          ) : grupos.length > 0 ? (
            <View style={styles.lista}>
              {grupos.map((grupo) => (
                <CartaoDisponibilidade
                  key={`${grupo.medico.id}:${grupo.data}`}
                  grupo={grupo}
                  onSelecionar={agendarHorario}
                />
              ))}
            </View>
          ) : (
            <EstadoVazioHorarios />
          )}
        </View>
      </ScrollView>
      {modalEspecialidadesAberto && (
        <ModalEspecialidades
          especialidades={catalogo}
          carregando={carregando}
          erro={erro}
          onFechar={() => setModalEspecialidadesAberto(false)}
          onSelecionar={abrirMedicosEspecialidade}
        />
      )}
      {modalMedicosAberto && (
        <SelecionarMedicoModal
          especialidades={especialidades}
          carregandoEspecialidades={carregando}
          erroEspecialidades={erro}
          onFechar={() => setModalMedicosAberto(false)}
          onSelecionar={agendarComMedico}
        />
      )}
    </SafeAreaView>
  );
}
