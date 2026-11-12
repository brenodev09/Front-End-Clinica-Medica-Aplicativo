
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
  Keyboard,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Search,
  HeartPulse,
  CalendarDays,
  ArrowRight,
  Clock3,
  Stethoscope,
  Check,
  SearchX,
} from "lucide-react-native";

import styles from "../../styles/user/especialidade.js";

// Dados fictícios para a etapa visual
const MEDICOS = [
  {
    id: 1,
    nome: "Dr. Carlos Mendes",
    especialidade: "Cardiologista",
    crm: "123456-SP",
    foto: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&auto=format&fit=crop",
    disponivel: true,
    proximoHorario: "14:30",
    diasAteConsulta: 0,
  },
  {
    id: 2,
    nome: "Dra. Mariana Oliveira",
    especialidade: "Cardiologista",
    crm: "234567-SP",
    foto: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&auto=format&fit=crop",
    disponivel: true,
    proximoHorario: "09:00",
    diasAteConsulta: 1,
  },
  {
    id: 3,
    nome: "Dr. Felipe Costa",
    especialidade: "Cardiologista",
    crm: "345678-SP",
    foto: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop",
    disponivel: true,
    proximoHorario: "16:00",
    diasAteConsulta: 3,
  },
  {
    id: 4,
    nome: "Dra. Beatriz Almeida",
    especialidade: "Cardiologista",
    crm: "456789-SP",
    foto: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop",
    disponivel: false,
    proximoHorario: null,
    diasAteConsulta: null,
  },
];

const FILTROS = [
  { id: "todos", label: "Todos" },
  { id: "disponiveis", label: "Disponíveis" },
  { id: "hoje", label: "Hoje" },
  { id: "semana", label: "Esta semana" },
];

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
        <Image
          source={{ uri: medico.foto }}
          style={styles.fotoMedico}
        />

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

  const nomeEspecialidade =
    especialidade?.nome || "Cardiologia";

  const [busca, setBusca] = useState("");
  const [filtroAtivo, setFiltroAtivo] = useState("todos");

  const medicosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    return MEDICOS.filter((medico) => {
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
  }, [busca, filtroAtivo]);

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
            <HeartPulse size={26} color="#2563EB" />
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

          {medicosFiltrados.length > 0 ? (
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
                Não encontramos médicos para sua busca.
                Experimente alterar os filtros.
              </Text>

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
            </View>
          )}
        </View>

        {/* INFORMAÇÃO INFERIOR */}
        <View style={styles.rodapeInfo}>
          <Clock3 size={17} color="#8795AC" />
          <Text style={styles.rodapeTexto}>
            Os horários apresentados são ilustrativos.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
