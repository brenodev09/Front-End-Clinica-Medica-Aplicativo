
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Stethoscope,
  ChevronRight,
  Pencil,
  X,
  AlertCircle,
  CalendarPlus,
  CheckCircle2,
  CalendarX2,
} from "lucide-react-native";

import styles from "../../styles/user/minhasConsultas";

// Dados fictícios para testar a interface
const CONSULTAS_INICIAIS = [
  {
    id: 1,
    medico: "Dr. Rafael Oliveira",
    especialidade: "Cardiologia",
    data: "2026-11-20",
    horario: "09:30",
    status: "confirmado",
    local: "Unidade Central",
    iniciais: "RO",
    corAvatar: "#DCEBFF",
  },
  {
    id: 2,
    medico: "Dra. Mariana Costa",
    especialidade: "Dermatologia",
    data: "2026-11-25",
    horario: "14:00",
    status: "agendado",
    local: "Unidade Central",
    iniciais: "MC",
    corAvatar: "#FCE7F3",
  },
  {
    id: 3,
    medico: "Dr. Lucas Almeida",
    especialidade: "Ortopedia",
    data: "2026-11-09",
    horario: "10:00",
    status: "concluido",
    local: "Unidade Central",
    iniciais: "LA",
    corAvatar: "#D1FAE5",
  },
  {
    id: 4,
    medico: "Dra. Camila Ferreira",
    especialidade: "Neurologia",
    data: "2026-11-05",
    horario: "15:30",
    status: "cancelado",
    local: "Unidade Central",
    iniciais: "CF",
    corAvatar: "#F3E8FF",
  },
];

const CORES_STATUS = {
  confirmado: {
    titulo: "Confirmada",
    fundo: "#DCFCE7",
    texto: "#15803D",
    ponto: "#22C55E",
  },
  agendado: {
    titulo: "Agendada",
    fundo: "#FEF3C7",
    texto: "#B45309",
    ponto: "#F59E0B",
  },
  concluido: {
    titulo: "Concluída",
    fundo: "#E8EDF5",
    texto: "#64748B",
    ponto: "#94A3B8",
  },
  cancelado: {
    titulo: "Cancelada",
    fundo: "#FEE2E2",
    texto: "#DC2626",
    ponto: "#EF4444",
  },
};

const formatarData = (data) => {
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

function ConsultaCard({ consulta, onDetalhes, onEditar, onCancelar }) {
  const podeGerenciar = ["agendado", "confirmado"].includes(consulta.status);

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
          <MapPin size={17} color="#2563EB" />
          <Text style={styles.infoTexto}>{consulta.local}</Text>
        </View>
      </View>

      <View style={styles.cardRodape}>
        <TouchableOpacity
          style={styles.detalhesBotao}
          onPress={() => onDetalhes(consulta)}
          activeOpacity={0.7}
        >
          <Text style={styles.detalhesTexto}>Ver detalhes</Text>
          <ChevronRight size={17} color="#2563EB" />
        </TouchableOpacity>

        {podeGerenciar && (
          <View style={styles.acoesContainer}>
            <TouchableOpacity
              style={styles.editarBotao}
              onPress={() => onEditar(consulta)}
              activeOpacity={0.7}
            >
              <Pencil size={15} color="#2563EB" />
              <Text style={styles.editarTexto}>Editar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelarBotao}
              onPress={() => onCancelar(consulta)}
              activeOpacity={0.7}
            >
              <X size={15} color="#DC2626" />
              <Text style={styles.cancelarTexto}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

function EstadoVazio({ aba, onAgendar }) {
  const mensagens = {
    proximas: {
      titulo: "Nenhuma consulta agendada",
      descricao: "Você ainda não possui consultas futuras.",
    },
    historico: {
      titulo: "Nenhuma consulta realizada",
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

export default function MinhasConsultas({ navigation }) {
  const [abaAtiva, setAbaAtiva] = useState("proximas");
  const [consultas, setConsultas] = useState(CONSULTAS_INICIAIS);
  const [modal, setModal] = useState(null);

  const consultasFiltradas = useMemo(() => {
    const hoje = "2026-11-13"; // Data fictícia do protótipo

    return consultas
      .filter((consulta) => {
        if (abaAtiva === "canceladas") {
          return consulta.status === "cancelado";
        }

        if (abaAtiva === "historico") {
          return consulta.status === "concluido" ||
            (consulta.data < hoje &&
              consulta.status !== "cancelado");
        }

        return (
          ["agendado", "confirmado"].includes(consulta.status) &&
          consulta.data >= hoje
        );
      })
      .sort((a, b) => {
        const dataA = `${a.data}T${a.horario}`;
        const dataB = `${b.data}T${b.horario}`;

        return abaAtiva === "proximas"
          ? dataA.localeCompare(dataB)
          : dataB.localeCompare(dataA);
      });
  }, [abaAtiva, consultas]);

  const confirmarCancelamento = () => {
    if (!modal?.consulta) return;

    setConsultas((anteriores) =>
      anteriores.map((consulta) =>
        consulta.id === modal.consulta.id
          ? { ...consulta, status: "cancelado" }
          : consulta
      )
    );

    setModal(null);
  };

  const fecharModal = () => setModal(null);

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

        {consultasFiltradas.length > 0 ? (
          <View style={styles.listaCards}>
            {consultasFiltradas.map((consulta) => (
              <ConsultaCard
                key={consulta.id}
                consulta={consulta}
                onDetalhes={(item) =>
                  setModal({ tipo: "detalhes", consulta: item })
                }
                onEditar={(item) =>
                  setModal({ tipo: "editar", consulta: item })
                }
                onCancelar={(item) =>
                  setModal({ tipo: "cancelar", consulta: item })
                }
              />
            ))}
          </View>
        ) : (
          <EstadoVazio
            aba={abaAtiva}
            onAgendar={() => setModal({ tipo: "agendar" })}
          />
        )}
      </ScrollView>

      {/* Modal de ações - apenas visual */}
      <Modal
        visible={modal !== null}
        transparent
        animationType="fade"
        onRequestClose={fecharModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalConteudo}>
            <TouchableOpacity
              style={styles.modalFechar}
              onPress={fecharModal}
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
              ) : modal?.tipo === "detalhes" ? (
                <CheckCircle2 size={29} color="#2563EB" />
              ) : (
                <CalendarDays size={29} color="#2563EB" />
              )}
            </View>

            <Text style={styles.modalTitulo}>
              {modal?.tipo === "cancelar"
                ? "Cancelar consulta?"
                : modal?.tipo === "editar"
                ? "Editar agendamento"
                : modal?.tipo === "detalhes"
                ? "Detalhes da consulta"
                : "Agendar consulta"}
            </Text>

            <Text style={styles.modalDescricao}>
              {modal?.tipo === "cancelar"
                ? `Deseja realmente cancelar sua consulta com ${modal.consulta.medico}?`
                : modal?.tipo === "editar"
                ? "Aqui você poderá alterar a data e o horário do seu agendamento."
                : modal?.tipo === "detalhes"
                ? `${modal.consulta.medico}\n${modal.consulta.especialidade}\n${formatarData(modal.consulta.data)} às ${modal.consulta.horario}`
                : "Aqui você poderá iniciar um novo agendamento."}
            </Text>

            {modal?.tipo === "cancelar" ? (
              <View style={styles.modalAcoes}>
                <TouchableOpacity
                  style={styles.modalVoltarBotao}
                  onPress={fecharModal}
                >
                  <Text style={styles.modalVoltarTexto}>
                    Voltar
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.modalConfirmarCancelar}
                  onPress={confirmarCancelamento}
                >
                  <Text style={styles.modalConfirmarTexto}>
                    Cancelar consulta
                  </Text>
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
        </View>
      </Modal>
    </SafeAreaView>
  );
}
