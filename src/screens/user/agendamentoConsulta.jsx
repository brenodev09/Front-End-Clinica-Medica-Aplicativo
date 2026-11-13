import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Stethoscope,
  Check,
  ChevronLeft,
  ChevronRight,
  Sun,
  Sunset,
  Moon,
  ClipboardPen
} from "lucide-react-native";

import { api } from "../../services/api";
import styles from "../../styles/user/agendamentoConsulta.js";

const PERIODOS = [
  {
    id: "manha",
    nome: "Manhã",
    Icone: Sun,
  },
  {
    id: "tarde",
    nome: "Tarde",
    Icone: Sunset,
  },
  {
    id: "noite",
    nome: "Noite",
    Icone: Moon,
  },
];

const DIAS_SEMANA = [
  "Dom",
  "Seg",
  "Ter",
  "Qua",
  "Qui",
  "Sex",
  "Sáb",
];

function gerarDatas() {
  const hoje = new Date();
  hoje.setHours(12, 0, 0, 0);

  return Array.from({ length: 14 }, (_, indice) => {
    const data = new Date(hoje);
    data.setDate(hoje.getDate() + indice);

    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");

    return {
      id: `${ano}-${mes}-${dia}`,
      data,
      dia: data.getDate(),
      diaSemana: DIAS_SEMANA[data.getDay()],
      hoje: indice === 0,
      indice,
    };
  });
}

function formatarDataCompleta(data) {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(data);
}

function formatarMes(data) {
  const texto = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(data);

  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function CardMedico({ medico }) {
  const [erroImagem, setErroImagem] = useState(false);

  return (
    <View style={styles.cardMedico}>
      <View style={styles.decoracaoCard} />

      <View style={styles.cardMedicoConteudo}>
        <View style={styles.informacoesMedico}>
          <View style={styles.tagEspecialidade}>
            <Stethoscope size={12} color="#FFFFFF" />
            <Text style={styles.tagEspecialidadeTexto}>
              {medico.especialidade}
            </Text>
          </View>

          <Text style={styles.nomeMedico} numberOfLines={3}>
            {medico.nome}
          </Text>

          {!!medico.crm && (
            <View style={styles.crmContainer}>
              <Check size={14} color="#BFDBFE" />
              <Text style={styles.crmTexto}>
                CRM {medico.crm}
              </Text>
            </View>
          )}

          <View style={styles.tagAgendamento}>
            <CalendarDays size={13} color="#FFFFFF" />
            <Text style={styles.tagAgendamentoTexto}>
              Agendamento de consulta
            </Text>
          </View>
        </View>

        <View style={styles.fotoContainer}>
          {medico.foto && !erroImagem ? (
            <Image
              source={{ uri: medico.foto }}
              style={styles.fotoMedico}
              resizeMode="cover"
              onError={() => setErroImagem(true)}
            />
          ) : (
            <View style={styles.fotoFallback}>
              <Stethoscope size={37} color="#2563EB" />
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

function SeletorDatas({
  datas,
  dataSelecionada,
  onSelecionar,
  onAnterior,
  onProximo,
  indiceInicio,
}) {
  const datasVisiveis = datas.slice(
    indiceInicio,
    indiceInicio + 7
  );

  return (
    <View style={styles.secao}>
      <View style={styles.tituloSecaoRow}>
        <View style={styles.tituloSecaoEsquerda}>
          <View style={styles.iconeTitulo}>
            <CalendarDays size={19} color="#2563EB" />
          </View>

          <Text style={styles.tituloSecao}>
            Escolha a data
          </Text>
        </View>
      </View>

      <View style={styles.calendarioContainer}>
        <View style={styles.mesCabecalho}>
          <View>
            <Text style={styles.mesTitulo}>
              {formatarMes(datasVisiveis[0].data)}
            </Text>
            <Text style={styles.mesSubtitulo}>
              Selecione o melhor dia
            </Text>
          </View>

          <View style={styles.mesNavegacao}>
            <TouchableOpacity
              style={[
                styles.botaoMes,
                indiceInicio === 0 && styles.botaoMesDesativado,
              ]}
              onPress={onAnterior}
              disabled={indiceInicio === 0}
              activeOpacity={0.7}
            >
              <ChevronLeft
                size={19}
                color={indiceInicio === 0 ? "#C3CBD7" : "#24334D"}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.botaoMes,
                indiceInicio >= 7 && styles.botaoMesDesativado,
              ]}
              onPress={onProximo}
              disabled={indiceInicio >= 7}
              activeOpacity={0.7}
            >
              <ChevronRight
                size={19}
                color={indiceInicio >= 7 ? "#C3CBD7" : "#24334D"}
              />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listaDatas}
        >
          {datasVisiveis.map((item) => {
            const selecionado = dataSelecionada === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.cardData,
                  selecionado && styles.cardDataSelecionada,
                ]}
                onPress={() => onSelecionar(item)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.diaSemana,
                    selecionado && styles.textoDataSelecionada,
                  ]}
                >
                  {item.diaSemana}
                </Text>

                <Text
                  style={[
                    styles.numeroDia,
                    selecionado && styles.textoDataSelecionada,
                  ]}
                >
                  {item.dia}
                </Text>

                <View
                  style={[
                    styles.indicadorData,
                    selecionado && styles.indicadorDataSelecionada,
                  ]}
                />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

function SeletorHorarios({
  periodoAtivo,
  onPeriodoChange,
  horariosPorPeriodo,
  carregando,
  erro,
  onTentarNovamente,
  horarioSelecionado,
  onHorarioChange,
}) {
  const horarios = horariosPorPeriodo[periodoAtivo];

  const totalDoDia = PERIODOS.reduce(
    (total, periodo) => total + horariosPorPeriodo[periodo.id].length,
    0
  );

  const estiloMensagem = {
    textAlign: "center",
    color: "#8795AC",
    fontSize: 14,
    lineHeight: 20,
    marginVertical: 24,
  };

  return (
    <View style={styles.secao}>
      <View style={styles.tituloSecaoRow}>
        <View style={styles.tituloSecaoEsquerda}>
          <View style={styles.iconeTitulo}>
            <Clock3 size={19} color="#2563EB" />
          </View>

          <Text style={styles.tituloSecao}>
            Escolha o horário
          </Text>
        </View>
      </View>

      <View style={styles.horariosContainer}>
        <Text style={styles.horariosDescricao}>
          Qual período você prefere?
        </Text>

        <View style={styles.periodosContainer}>
          {PERIODOS.map(({ id, nome, Icone }) => {
            const ativo = periodoAtivo === id;

            return (
              <TouchableOpacity
                key={id}
                style={[
                  styles.periodoBotao,
                  ativo && styles.periodoBotaoAtivo,
                ]}
                onPress={() => onPeriodoChange(id)}
                activeOpacity={0.8}
              >
                <Icone
                  size={17}
                  color={ativo ? "#2563EB" : "#8A98AD"}
                />

                <Text
                  style={[
                    styles.periodoTexto,
                    ativo && styles.periodoTextoAtivo,
                  ]}
                >
                  {nome}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.horariosCabecalho}>
          <Text style={styles.horariosTitulo}>
            Horários
          </Text>

          {!carregando && !erro && (
            <Text style={styles.horariosQuantidade}>
              {horarios.length}{" "}
              {horarios.length === 1 ? "livre" : "livres"}
            </Text>
          )}
        </View>

        {carregando ? (
          <ActivityIndicator
            color="#2563EB"
            style={{ marginVertical: 32 }}
          />
        ) : erro ? (
          <View>
            <Text style={estiloMensagem}>
              Não foi possível carregar os horários.
            </Text>

            <TouchableOpacity
              onPress={onTentarNovamente}
              activeOpacity={0.8}
              style={{ alignSelf: "center", marginBottom: 16 }}
            >
              <Text
                style={{
                  color: "#2563EB",
                  fontWeight: "700",
                  fontSize: 14,
                }}
              >
                Tentar novamente
              </Text>
            </TouchableOpacity>
          </View>
        ) : totalDoDia === 0 ? (
          <Text style={estiloMensagem}>
            Não há horários disponíveis nesta data.
            Escolha outro dia.
          </Text>
        ) : horarios.length === 0 ? (
          <Text style={estiloMensagem}>
            Sem horários livres neste período.
            Experimente outro período.
          </Text>
        ) : (
          <View style={styles.gridHorarios}>
            {horarios.map((horario) => {
              const selecionado = horarioSelecionado === horario;

              return (
                <TouchableOpacity
                  key={horario}
                  onPress={() => onHorarioChange(horario)}
                  activeOpacity={0.8}
                  style={[
                    styles.botaoHorario,
                    selecionado && styles.horarioSelecionado,
                  ]}
                >
                  <Text
                    style={[
                      styles.horarioTexto,
                      selecionado && styles.horarioTextoSelecionado,
                    ]}
                  >
                    {horario}
                  </Text>

                  {selecionado && (
                    <Check size={13} color="#FFFFFF" />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <View style={styles.legendaContainer}>
          <View style={styles.legendaItem}>
            <View style={styles.legendaLivre} />
            <Text style={styles.legendaTexto}>Livre</Text>
          </View>

          <View style={styles.legendaItem}>
            <View style={styles.legendaSelecionado} />
            <Text style={styles.legendaTexto}>Selecionado</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function SelecionarHorario({ navigation, route }) {
  const medicoRecebido = route?.params?.medico;
  const especialidadeRecebida = route?.params?.especialidade;

  const medico = {
    id: medicoRecebido?.id ?? null,
    nome:
      medicoRecebido?.nome ??
      medicoRecebido?.usuario?.nome ??
      "Médico",
    especialidade:
      medicoRecebido?.especialidade?.nome ??
      (typeof medicoRecebido?.especialidade === "string"
        ? medicoRecebido.especialidade
        : null) ??
      especialidadeRecebida?.nome ??
      "Especialidade",
    crm: medicoRecebido?.crm ?? "",
    foto:
      medicoRecebido?.foto ??
      medicoRecebido?.foto_perfil ??
      null,
  };

  const datas = useMemo(() => gerarDatas(), []);

  const [dataSelecionada, setDataSelecionada] = useState(datas[0].id);
  const [indiceInicio, setIndiceInicio] = useState(0);
  const [periodoAtivo, setPeriodoAtivo] = useState("manha");
  const [horarioSelecionado, setHorarioSelecionado] = useState(null);
  const [motivoConsulta, setMotivoConsulta] = useState("");

  // horários livres reais do médico na data escolhida (["08:00", "08:30", ...])
  const [horarios, setHorarios] = useState([]);
  const [carregandoHorarios, setCarregandoHorarios] = useState(true);
  const [erroHorarios, setErroHorarios] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  const dataAtual = datas.find(
    (item) => item.id === dataSelecionada
  );

  // busca os horários sempre que a data muda (ou ao tentar novamente)
  useEffect(() => {
    let ativo = true;

    const carregar = async () => {
      if (!medico.id) {
        setHorarios([]);
        setCarregandoHorarios(false);
        return;
      }

      try {
        setCarregandoHorarios(true);
        setErroHorarios(false);

        const { data } = await api.get(
          `/medicos/${medico.id}/horarios`,
          { params: { data: dataSelecionada } }
        );

        if (!ativo) return;

        // "2026-11-14 09:30:00" -> "09:30"
        setHorarios(
          data.horarios_disponiveis.map((h) => h.inicio.slice(11, 16))
        );
      } catch (error) {
        console.error(error);

        if (ativo) {
          setHorarios([]);
          setErroHorarios(true);
        }
      } finally {
        if (ativo) setCarregandoHorarios(false);
      }
    };

    carregar();

    return () => {
      ativo = false;
    };
  }, [medico.id, dataSelecionada, tentativa]);

  // separa os horários em manhã (< 12h), tarde (12h-17h59) e noite (>= 18h)
  const horariosPorPeriodo = useMemo(() => {
    const grupos = { manha: [], tarde: [], noite: [] };

    horarios.forEach((horario) => {
      const hora = Number(horario.slice(0, 2));

      if (hora < 12) grupos.manha.push(horario);
      else if (hora < 18) grupos.tarde.push(horario);
      else grupos.noite.push(horario);
    });

    return grupos;
  }, [horarios]);

  // ao carregar um dia, abre o primeiro período que tenha horários
  useEffect(() => {
    if (carregandoHorarios) return;
    if (horariosPorPeriodo[periodoAtivo].length > 0) return;

    const primeiro = PERIODOS.find(
      (periodo) => horariosPorPeriodo[periodo.id].length > 0
    );

    if (primeiro) setPeriodoAtivo(primeiro.id);
  }, [horariosPorPeriodo, carregandoHorarios]);

  function selecionarData(item) {
    setDataSelecionada(item.id);
    setHorarioSelecionado(null);
  }

  function selecionarPeriodo(periodo) {
    setPeriodoAtivo(periodo);
    setHorarioSelecionado(null);
  }

  function continuar() {
    if (!horarioSelecionado) return;

    const selecao = {
      medicoId: medico.id,
      data: dataSelecionada,
      horario: horarioSelecionado,
      data_hora_inicio: `${dataSelecionada} ${horarioSelecionado}:00`,
      motivo_consulta: motivoConsulta.trim() || null,
    };

    // Apenas demonstração visual.
    // Não realiza agendamento nem envia dados à API.
    console.log("Dados da seleção:", {
      ...selecao,
      motivo_consulta: selecao.motivo_consulta
        ? "[preenchido]"
        : null,
    });
  }
  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom"]}
    >
      <StatusBar
        backgroundColor="#F5F7FC"
        barStyle="dark-content"
      />

      {/* CABEÇALHO */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation?.goBack()}
          activeOpacity={0.7}
        >
          <ArrowLeft size={22} color="#1C2A44" />
        </TouchableOpacity>

        <View style={styles.headerCentro}>
          <Text style={styles.headerTitulo}>
            Agendar consulta
          </Text>
          <Text style={styles.headerSubtitulo}>
            Escolha a data e o horário
          </Text>
        </View>

        <View style={styles.headerIcone}>
          <CalendarDays size={21} color="#2563EB" />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* MÉDICO */}
        <CardMedico medico={medico} />

        {/* DATA */}
        <SeletorDatas
          datas={datas}
          dataSelecionada={dataSelecionada}
          indiceInicio={indiceInicio}
          onSelecionar={selecionarData}
          onAnterior={() => setIndiceInicio(0)}
          onProximo={() => setIndiceInicio(7)}
        />

        {/* HORÁRIOS */}
        <SeletorHorarios
          periodoAtivo={periodoAtivo}
          onPeriodoChange={selecionarPeriodo}
          horariosPorPeriodo={horariosPorPeriodo}
          carregando={carregandoHorarios}
          erro={erroHorarios}
          onTentarNovamente={() => setTentativa((t) => t + 1)}
          horarioSelecionado={horarioSelecionado}
          onHorarioChange={setHorarioSelecionado}
        />

        {/* MOTIVO DA CONSULTA */}
        <View style={styles.secao}>
          <View style={styles.tituloSecaoRow}>
            <View style={styles.tituloSecaoEsquerda}>
              <View style={styles.iconeTitulo}>
                <ClipboardPen size={19} color="#2563EB" />
              </View>

              <Text style={styles.tituloSecao}>
                Motivo da consulta
              </Text>
            </View>

            <View style={styles.tagOpcional}>
              <Text style={styles.tagOpcionalTexto}>
                Opcional
              </Text>
            </View>
          </View>

          <View style={styles.motivoContainer}>
            <Text style={styles.motivoDescricao}>
              Conte brevemente o motivo do seu agendamento
              para ajudar o médico a se preparar.
            </Text>

            <TextInput
              style={styles.motivoInput}
              placeholder="Ex.: Consulta de rotina, avaliação de exames ou acompanhamento médico..."
              placeholderTextColor="#9AA8BC"
              value={motivoConsulta}
              onChangeText={setMotivoConsulta}
              multiline
              numberOfLines={4}
              maxLength={500}
              textAlignVertical="top"
              accessibilityLabel="Motivo da consulta"
            />

            <View style={styles.motivoRodape}>
              <Text style={styles.motivoDica}>
                Evite informar dados sensíveis desnecessários.
              </Text>

              <Text style={styles.motivoContador}>
                {motivoConsulta.length}/500
              </Text>
            </View>
          </View>
        </View>

        {/* RESUMO */}
        <View style={styles.resumoContainer}>
          <View style={styles.resumoCabecalho}>
            <View style={styles.resumoIcone}>
              <CalendarDays size={18} color="#2563EB" />
            </View>

            <Text style={styles.resumoTitulo}>
              Resumo da sua escolha
            </Text>
          </View>

          <Text style={styles.resumoData}>
            {formatarDataCompleta(dataAtual.data)}
          </Text>

          <View style={styles.resumoHorarioRow}>
            <Clock3 size={16} color="#8795AC" />

            <Text style={styles.resumoHorario}>
              {horarioSelecionado
                ? `Às ${horarioSelecionado}`
                : "Selecione um horário"}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* RODAPÉ FIXO */}
      <View style={styles.footer}>
        <View style={styles.footerInformacoes}>
          <View>
            <Text style={styles.footerLabel}>
              Horário selecionado
            </Text>

            <Text style={styles.footerHorario}>
              {horarioSelecionado || "--:--"}
            </Text>
          </View>

          {horarioSelecionado && (
            <View style={styles.footerDataBadge}>
              <CalendarDays size={14} color="#2563EB" />

              <Text style={styles.footerDataTexto}>
                {dataAtual.dia}/
                {String(
                  dataAtual.data.getMonth() + 1
                ).padStart(2, "0")}
              </Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={[
            styles.botaoContinuar,
            !horarioSelecionado &&
            styles.botaoContinuarDesativado,
          ]}
          disabled={!horarioSelecionado}
          activeOpacity={0.85}
          onPress={continuar}
        >
          <Text style={styles.botaoContinuarTexto}>
            Continuar
          </Text>

          <ArrowRight size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
} 