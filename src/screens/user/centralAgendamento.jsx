import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Image,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ChevronRight,
  Search,
  X,
  Stethoscope,
  UserRound,
  CalendarClock,
  CalendarDays,
  CalendarCheck,
  HeartPulse,
  Clock,
} from "lucide-react-native";

import { useEspecialidadesAtivas } from "../../hooks/useEspecialidadesAtivas";
import ModalEspecialidades from "../../components/ModalEspecialidades";
import SelecionarMedicoModal from "../../components/SelecionarMedicoModal/SelecionarMedicoModal";
import { api } from "../../services/api";
import { obterIconeEspecialidade } from "../../utils/iconsEspecialidades";
import styles, { cores } from "../../styles/user/centralAgendamento";

/* ------------------------------------------------------------------ */
/* Dados mockados (substituir pela API futuramente)                    */
/* ------------------------------------------------------------------ */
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
  {
    chave: "disponibilidade",
    titulo: "Por disponibilidade",
    descricao: "Veja os próximos horários livres",
    Icone: CalendarClock,
  },
];

// "dia" é a quantidade de dias a partir de hoje
const HORARIOS_MOCK = [
  {
    id: 1,
    nome: "Dra. Helena Carvalho",
    especialidade: "Cardiologia",
    foto: "https://randomuser.me/api/portraits/women/44.jpg",
    dia: 0,
    horarios: ["14:00", "14:30", "15:30", "16:00"],
  },
  {
    id: 2,
    nome: "Dr. Rafael Menezes",
    especialidade: "Dermatologia",
    foto: "https://randomuser.me/api/portraits/men/32.jpg",
    dia: 0,
    horarios: ["16:30", "17:00"],
  },
  {
    id: 3,
    nome: "Dra. Camila Torres",
    especialidade: "Ginecologia",
    foto: "https://randomuser.me/api/portraits/women/68.jpg",
    dia: 1,
    horarios: ["08:30", "09:00", "10:30", "11:00", "13:30"],
  },
  {
    id: 4,
    nome: "Dr. André Souza",
    especialidade: "Ortopedia",
    foto: "https://randomuser.me/api/portraits/men/45.jpg",
    dia: 1,
    horarios: ["09:30", "10:00", "15:00"],
  },
  {
    id: 5,
    nome: "Dra. Beatriz Lima",
    especialidade: "Pediatria",
    foto: "https://randomuser.me/api/portraits/women/12.jpg",
    dia: 3,
    horarios: ["08:00", "09:30", "11:30", "14:00"],
  },
];

const FILTROS_DIA = [
  { chave: "todos", label: "Todos", aceita: () => true },
  { chave: "hoje", label: "Hoje", aceita: (dia) => dia === 0 },
  { chave: "amanha", label: "Amanhã", aceita: (dia) => dia === 1 },
  { chave: "semana", label: "Esta semana", aceita: (dia) => dia <= 6 },
];

/* ------------------------------------------------------------------ */
/* Funções auxiliares                                                  */
/* ------------------------------------------------------------------ */
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function rotuloDoDia(diasAPartirDeHoje) {
  const data = new Date();
  data.setDate(data.getDate() + diasAPartirDeHoje);
  const base = `${data.getDate()} ${MESES[data.getMonth()]}`;
  if (diasAPartirDeHoje === 0) return `Hoje, ${base}`;
  if (diasAPartirDeHoje === 1) return `Amanhã, ${base}`;
  return `${DIAS[data.getDay()]}, ${base}`;
}

function iniciais(nome) {
  const partes = nome.replace(/^(Dr|Dra)\.?\s+/i, "").split(" ");
  return `${partes[0]?.[0] || ""}${partes[1]?.[0] || ""}`.toUpperCase();
}

/* ------------------------------------------------------------------ */
/* Componentes reutilizáveis                                           */
/* ------------------------------------------------------------------ */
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

function CartaoOpcao({ item, onPress }) {
  const Icone = item.Icone;
  return (
    <Pressionavel
      style={styles.opcao}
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

/* Mostra a foto do médico; se não carregar, cai para as iniciais */
function FotoMedico({ uri, nome }) {
  const [falhou, setFalhou] = useState(false);

  if (!uri || falhou) {
    return (
      <View style={[styles.foto, styles.fotoIniciais]}>
        <Text style={styles.fotoIniciaisTexto}>{iniciais(nome)}</Text>
      </View>
    );
  }

  return <Image source={{ uri }} style={styles.foto} onError={() => setFalhou(true)} />;
}

function CartaoHorario({ item, horarioSelecionado, onSelecionar }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <FotoMedico uri={item.foto} nome={item.nome} />
        <View style={styles.cardInfo}>
          <Text style={styles.medicoNome} numberOfLines={1}>
            {item.nome}
          </Text>
          <Text style={styles.medicoEspecialidade} numberOfLines={1}>
            {item.especialidade}
          </Text>
        </View>
      </View>

      <View style={styles.cardData}>
        <CalendarDays size={16} color={cores.primaria} />
        <Text style={styles.cardDataTexto}>{rotuloDoDia(item.dia)}</Text>
      </View>

      <View style={styles.horarios}>
        {item.horarios.map((hora) => {
          const ativo = hora === horarioSelecionado;
          return (
            <Pressionavel
              key={hora}
              style={[styles.horario, ativo && styles.horarioAtivo]}
              onPress={() => onSelecionar(item.id, hora)}
              accessibilityRole="button"
              accessibilityState={{ selected: ativo }}
              accessibilityLabel={`Horário ${hora}`}
            >
              <Text style={[styles.horarioTexto, ativo && styles.horarioTextoAtivo]}>{hora}</Text>
            </Pressionavel>
          );
        })}
      </View>

      {horarioSelecionado ? (
        <Pressionavel style={styles.botaoAgendar} accessibilityRole="button">
          <Clock size={17} color="#FFFFFF" strokeWidth={2.4} />
          <Text style={styles.botaoAgendarTexto}>Agendar às {horarioSelecionado}</Text>
        </Pressionavel>
      ) : null}
    </View>
  );
}

function EstadoVazioHorarios() {
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <CalendarClock size={28} color={cores.primaria} strokeWidth={1.9} />
      </View>
      <Text style={styles.vazioTitulo}>Sem horários neste período</Text>
      <Text style={styles.vazioTexto}>Tente outro filtro para ver mais opções.</Text>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Tela                                                                */
/* ------------------------------------------------------------------ */
export default function CentralAgendamento({ navigation }) {
  const { especialidades, catalogo, carregando, erro } = useEspecialidadesAtivas();
  const [modalEspecialidadesAberto, setModalEspecialidadesAberto] = useState(false);
  const [modalMedicosAberto, setModalMedicosAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const [filtroDia, setFiltroDia] = useState("todos");
  // Um horário selecionado por médico: { [idDoMedico]: "14:30" }
  const [selecionados, setSelecionados] = useState({});

  const horariosFiltrados = useMemo(() => {
    const filtro = FILTROS_DIA.find((f) => f.chave === filtroDia);
    return HORARIOS_MOCK.filter((item) => filtro.aceita(item.dia));
  }, [filtroDia]);

  const alternarHorario = (id, hora) =>
    setSelecionados((atual) => ({ ...atual, [id]: atual[id] === hora ? null : hora }));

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
          <View style={styles.opcoes}>
            {FORMAS_DE_AGENDAR.map((item) => (
              <CartaoOpcao
                key={item.chave}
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
          {horariosFiltrados.length > 0 ? (
            <View style={styles.lista}>
              {horariosFiltrados.map((item) => (
                <CartaoHorario
                  key={item.id}
                  item={item}
                  horarioSelecionado={selecionados[item.id]}
                  onSelecionar={alternarHorario}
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
