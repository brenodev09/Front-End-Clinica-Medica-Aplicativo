import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
  Keyboard,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Search,
  CalendarDays,
  ArrowRight,
  Stethoscope,
  Check,
  SearchX,
  User,
} from "lucide-react-native";

import { api } from "../../services/api.js";
import { obterIconeEspecialidade } from "../../utils/iconsEspecialidades.js";
import styles from "../../styles/user/especialidade.js";

const FILTROS = [
  { id: "todos", label: "Todos" },
  { id: "disponiveis", label: "Disponíveis" },
  { id: "hoje", label: "Hoje" },
  { id: "semana", label: "Esta semana" },
];

// monta a URL completa da foto (a API pode devolver só o caminho)
const urlImagem = (caminho) => {
  if (!caminho) return null;
  if (caminho.startsWith("http")) return caminho;

  return `${api.defaults.baseURL}${caminho}`;
};

// transforma o retorno da API no formato usado pelo card
const converterMedico = (medico) => ({
  id: medico.id,
  nome: medico.nome,
  especialidade: medico.especialidade,
  crm: `${medico.crm}-${medico.uf_crm}`,
  foto: urlImagem(medico.foto),
  disponivel: medico.proximo_horario !== null,
  proximoHorario: medico.proximo_horario
    ? medico.proximo_horario.slice(11, 16)
    : null,
  diasAteConsulta: medico.dias_ate_consulta,
});

function formatarProximaConsulta(medico) {
  if (!medico.disponivel || !medico.proximoHorario) {
    return "Sem horários disponíveis";
  }

  const dias = medico.diasAteConsulta;

  if (dias === 0) return `Hoje, ${medico.proximoHorario}`;
  if (dias === 1) return `Amanhã, ${medico.proximoHorario}`;

  const data = new Date();
  data.setDate(data.getDate() + dias);

  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");

  return `${dia}/${mes}, ${medico.proximoHorario}`;
}

function CardMedico({ medico, onAgendar }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        {medico.foto ? (
          <Image
            source={{ uri: medico.foto }}
            style={styles.fotoMedico}
          />
        ) : (
          <View
            style={[
              styles.fotoMedico,
              {
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#E8F0FF",
              },
            ]}
          >
            <User size={30} color="#2563EB" />
          </View>
        )}

        <View style={styles.infoMedico}>
          <Text style={styles.nomeMedico} numberOfLines={2}>
            {medico.nome}
          </Text>

          <Text style={styles.especialidadeMedico}>
            {medico.especialidade}
          </Text>

          <Text style={styles.crmMedico}>
            CRM {medico.crm}
          </Text>
        </View>
      </View>

      <View style={styles.statusContainer}>
        <View
          style={[
            styles.statusBadge,
            !medico.disponivel && styles.statusIndisponivel,
          ]}
        >
          <View
            style={[
              styles.statusDot,
              !medico.disponivel && styles.dotIndisponivel,
            ]}
          />

          <Text
            style={[
              styles.statusTexto,
              !medico.disponivel && styles.textoIndisponivel,
            ]}
          >
            {medico.disponivel ? "Disponível" : "Indisponível"}
          </Text>
        </View>
      </View>

      <View style={styles.divisor} />

      <View style={styles.agendaContainer}>
        <View style={styles.agendaIcone}>
          <CalendarDays size={20} color="#2563EB" />
        </View>

        <View style={styles.agendaInfo}>
          <Text style={styles.agendaLabel}>
            Próximo horário
          </Text>

          <Text
            style={[
              styles.agendaHorario,
              !medico.disponivel && styles.horarioIndisponivel,
            ]}
            numberOfLines={2}
          >
            {formatarProximaConsulta(medico)}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.botaoAgendar,
          !medico.disponivel && styles.botaoDesabilitado,
        ]}
        activeOpacity={0.8}
        disabled={!medico.disponivel}
        onPress={() => onAgendar(medico)}
      >
        <Text style={styles.botaoAgendarTexto}>
          {medico.disponivel
            ? "Agendar consulta"
            : "Sem horários disponíveis"}
        </Text>

        {medico.disponivel && (
          <ArrowRight size={19} color="#FFFFFF" />
        )}
      </TouchableOpacity>
    </View>
  );
}

export default function MedicosEspecialidade({ navigation, route }) {
  const especialidade = route?.params?.especialidade;

  const nomeEspecialidade = especialidade?.nome || "Especialidade";
  const IconeEspecialidade =
    obterIconeEspecialidade(nomeEspecialidade) || Stethoscope;

  const [medicos, setMedicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  const [busca, setBusca] = useState("");
  const [filtroAtivo, setFiltroAtivo] = useState("todos");

  useEffect(() => {
    let ativo = true;

    const carregar = async () => {
      if (!especialidade?.id) {
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        setErro(false);

        const { data } = await api.get(
          `/medicos/especialidade/${especialidade.id}`
        );

        if (ativo) setMedicos(data.map(converterMedico));
      } catch (error) {
        console.error(error);
        if (ativo) setErro(true);
      } finally {
        if (ativo) setCarregando(false);
      }
    };

    carregar();

    return () => {
      ativo = false;
    };
  }, [especialidade?.id]);

  const medicosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    return medicos.filter((medico) => {
      const correspondeBusca = medico.nome
        .toLowerCase()
        .includes(termo);

      if (!correspondeBusca) return false;

      switch (filtroAtivo) {
        case "disponiveis":
          return medico.disponivel;

        case "hoje":
          return (
            medico.disponivel &&
            medico.diasAteConsulta === 0
          );

        case "semana":
          return (
            medico.disponivel &&
            medico.diasAteConsulta >= 0 &&
            medico.diasAteConsulta <= 6
          );

        default:
          return true;
      }
    });
  }, [medicos, busca, filtroAtivo]);

  const handleAgendar = (medico) => {
    // Integração com a próxima tela será feita depois.
    console.log("Médico selecionado:", medico);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F7FC"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() => navigation?.goBack()}
            activeOpacity={0.7}
          >
            <ArrowLeft size={22} color="#1C2A44" />
          </TouchableOpacity>

          <View style={styles.headerTextos}>
            <Text style={styles.headerTitulo}>
              {nomeEspecialidade}
            </Text>
            <Text style={styles.headerSubtitulo}>
              Encontre seu especialista
            </Text>
          </View>

          <View style={styles.headerIcone}>
            <IconeEspecialidade size={26} color="#2563EB" />
          </View>
        </View>

        {/* APRESENTAÇÃO */}
        <View style={styles.introducao}>
          <Text style={styles.introducaoTitulo}>
            Sua saúde em boas mãos
          </Text>

          <Text style={styles.introducaoDescricao}>
            Encontre o profissional ideal e escolha o melhor
            horário para sua consulta.
          </Text>
        </View>

        {/* CAMPO DE BUSCA */}
        <View style={styles.buscaContainer}>
          <Search size={20} color="#8795AC" />

          <TextInput
            style={styles.inputBusca}
            placeholder="Buscar médico pelo nome..."
            placeholderTextColor="#98A5B8"
            value={busca}
            onChangeText={setBusca}
            returnKeyType="search"
            autoCorrect={false}
          />

          {busca.length > 0 && (
            <TouchableOpacity onPress={() => setBusca("")}>
              <Text style={styles.limparBusca}>Limpar</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* FILTROS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtrosContainer}
          keyboardShouldPersistTaps="handled"
        >
          {FILTROS.map((filtro) => {
            const ativo = filtroAtivo === filtro.id;

            return (
              <TouchableOpacity
                key={filtro.id}
                style={[
                  styles.filtroBotao,
                  ativo && styles.filtroAtivo,
                ]}
                onPress={() => {
                  Keyboard.dismiss();
                  setFiltroAtivo(filtro.id);
                }}
                activeOpacity={0.8}
              >
                {ativo && (
                  <Check size={14} color="#FFFFFF" />
                )}

                <Text
                  style={[
                    styles.filtroTexto,
                    ativo && styles.filtroTextoAtivo,
                  ]}
                >
                  {filtro.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* LISTAGEM */}
        <View style={styles.secaoMedicos}>
          <View style={styles.secaoCabecalho}>
            <View>
              <Text style={styles.secaoTitulo}>
                Nossos especialistas
              </Text>

              <Text style={styles.secaoSubtitulo}>
                {medicosFiltrados.length}{" "}
                {medicosFiltrados.length === 1
                  ? "médico encontrado"
                  : "médicos encontrados"}
              </Text>
            </View>

            <View style={styles.iconeSecao}>
              <Stethoscope size={20} color="#2563EB" />
            </View>
          </View>

          {carregando ? (
            <ActivityIndicator
              color="#2563EB"
              style={{ marginVertical: 40 }}
            />
          ) : erro ? (
            <View style={styles.estadoVazio}>
              <View style={styles.estadoVazioIcone}>
                <SearchX size={32} color="#2563EB" />
              </View>

              <Text style={styles.estadoVazioTitulo}>
                Não foi possível carregar
              </Text>

              <Text style={styles.estadoVazioTexto}>
                Verifique sua conexão e tente novamente.
              </Text>
            </View>
          ) : medicosFiltrados.length > 0 ? (
            medicosFiltrados.map((medico) => (
              <CardMedico
                key={medico.id}
                medico={medico}
                onAgendar={handleAgendar}
              />
            ))
          ) : (
            <View style={styles.estadoVazio}>
              <View style={styles.estadoVazioIcone}>
                <SearchX size={32} color="#2563EB" />
              </View>

              <Text style={styles.estadoVazioTitulo}>
                Nenhum médico encontrado
              </Text>

              <Text style={styles.estadoVazioTexto}>
                {medicos.length === 0
                  ? "Ainda não há médicos disponíveis nesta especialidade."
                  : "Não encontramos médicos para sua busca. Experimente alterar os filtros."}
              </Text>

              {medicos.length > 0 && (
                <TouchableOpacity
                  style={styles.botaoLimparFiltros}
                  onPress={() => {
                    setBusca("");
                    setFiltroAtivo("todos");
                  }}
                >
                  <Text style={styles.botaoLimparTexto}>
                    Limpar filtros
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}