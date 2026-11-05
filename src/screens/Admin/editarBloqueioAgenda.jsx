
import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
  Platform,
  StatusBar,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  FileText,
  Check,
  AlertCircle,
  Stethoscope,
} from "lucide-react-native";

import styles from "../../styles/Admin/editarBloqueioAgenda";

const motivosSugeridos = [
  "Compromisso pessoal",
  "Férias",
  "Reunião",
  "Congresso médico",
  "Indisponibilidade",
];

const bloqueioExemplo = {
  id: 24,
  motivo: "Compromisso pessoal",
  data_hora_inicio: "2026-11-10 08:00:00",
  data_hora_fim: "2026-11-10 12:00:00",
  ativo: true,
};

function converterData(valor) {
  if (!valor) return new Date();

  // Evita interpretações de fuso horário ao receber DATETIME do MySQL.
  const partes = String(valor).replace("T", " ").split(" ");
  const [ano, mes, dia] = partes[0].split("-").map(Number);
  const [hora = "00:00:00"] = partes.slice(1);
  const [h, m, s] = hora.split(":").map(Number);

  return new Date(ano, mes - 1, dia, h || 0, m || 0, s || 0);
}

function combinarDataHora(data, hora) {
  const resultado = new Date(data);
  resultado.setHours(
    hora.getHours(),
    hora.getMinutes(),
    0,
    0
  );
  return resultado;
}

function formatarData(data) {
  return data.toLocaleDateString("pt-BR");
}

function formatarHora(data) {
  return data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatarDataHora(data) {
  return `${formatarData(data)} às ${formatarHora(data)}`;
}

function formatarParaBanco(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  const hora = String(data.getHours()).padStart(2, "0");
  const minuto = String(data.getMinutes()).padStart(2, "0");
  const segundo = String(data.getSeconds()).padStart(2, "0");

  return `${ano}-${mes}-${dia} ${hora}:${minuto}:${segundo}`;
}

export default function EditarBloqueio({ navigation, route }) {
  const bloqueio = route?.params?.bloqueio || bloqueioExemplo;

  const [motivo, setMotivo] = useState("");
  const [dataInicio, setDataInicio] = useState(new Date());
  const [dataFim, setDataFim] = useState(new Date());
  const [horaInicio, setHoraInicio] = useState(new Date());
  const [horaFim, setHoraFim] = useState(new Date());
  const [diaInteiro, setDiaInteiro] = useState(false);

  const [seletor, setSeletor] = useState(null);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    const inicio = converterData(bloqueio.data_hora_inicio);
    const fim = converterData(bloqueio.data_hora_fim);

    setMotivo(bloqueio.motivo || "");
    setDataInicio(inicio);
    setDataFim(fim);
    setHoraInicio(inicio);
    setHoraFim(fim);

    setDiaInteiro(
      inicio.getHours() === 0 &&
      inicio.getMinutes() === 0 &&
      fim.getHours() === 23 &&
      fim.getMinutes() === 59
    );

    setCarregado(true);
  }, [bloqueio]);

  const inicioBloqueio = useMemo(() => {
    return combinarDataHora(
      dataInicio,
      diaInteiro ? new Date(0, 0, 0, 0, 0) : horaInicio
    );
  }, [dataInicio, horaInicio, diaInteiro]);

  const fimBloqueio = useMemo(() => {
    return combinarDataHora(
      dataFim,
      diaInteiro ? new Date(0, 0, 0, 23, 59) : horaFim
    );
  }, [dataFim, horaFim, diaInteiro]);

  const alteracoes = useMemo(() => {
    if (!carregado) return false;

    const inicioOriginal = converterData(bloqueio.data_hora_inicio);
    const fimOriginal = converterData(bloqueio.data_hora_fim);

    return (
      motivo.trim() !== (bloqueio.motivo || "") ||
      inicioBloqueio.getTime() !== inicioOriginal.getTime() ||
      fimBloqueio.getTime() !== fimOriginal.getTime()
    );
  }, [carregado, bloqueio, motivo, inicioBloqueio, fimBloqueio]);

  function atualizarData(valor, tipo) {
    setSeletor(null);

    if (!valor) return;

    if (tipo === "dataInicio") {
      setDataInicio(valor);

      if (valor > dataFim) {
        setDataFim(valor);
      }
    }

    if (tipo === "dataFim") {
      setDataFim(valor);
    }

    if (tipo === "horaInicio") {
      setHoraInicio(valor);
    }

    if (tipo === "horaFim") {
      setHoraFim(valor);
    }
  }

  function validarFormulario() {
    if (!motivo.trim()) {
      Alert.alert("Atenção", "Informe o motivo do bloqueio.");
      return false;
    }

    if (dataInicio < new Date(new Date().setHours(0, 0, 0, 0))) {
      Alert.alert(
        "Data inválida",
        "A data inicial não pode ser anterior ao dia atual."
      );
      return false;
    }

    if (inicioBloqueio >= fimBloqueio) {
      Alert.alert(
        "Período inválido",
        "A data e o horário de término devem ser posteriores ao início."
      );
      return false;
    }

    return true;
  }

  function salvarAlteracoes() {
    if (!validarFormulario()) return;

    if (!alteracoes) {
      Alert.alert(
        "Nenhuma alteração",
        "Você não modificou nenhuma informação deste bloqueio."
      );
      return;
    }

    const dadosAtualizados = {
      ...bloqueio,
      motivo: motivo.trim(),
      data_hora_inicio: formatarParaBanco(inicioBloqueio),
      data_hora_fim: formatarParaBanco(fimBloqueio),
    };

    Alert.alert(
      "Salvar alterações?",
      "Deseja realmente atualizar as informações deste bloqueio?",
      [
        {
          text: "Continuar editando",
          style: "cancel",
        },
        {
          text: "Salvar",
          onPress: () => {
            // Simulação local. A integração com a API será feita depois.
            Alert.alert(
              "Alterações salvas!",
              "As informações do bloqueio foram atualizadas.",
              [
                {
                  text: "Voltar",
                  onPress: () => navigation.goBack(),
                },
              ]
            );

            console.log("Bloqueio atualizado:", dadosAtualizados);
          },
        },
      ]
    );
  }

  if (!carregado) return null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
      >
        {/* Cabeçalho */}
        <View style={styles.cabecalho}>
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft size={22} color="#334155" />
          </TouchableOpacity>

          <View style={styles.cabecalhoTexto}>
            <Text style={styles.titulo}>Editar bloqueio</Text>
            <Text style={styles.subtitulo}>
              Atualize as informações deste bloqueio
            </Text>
          </View>
        </View>

        {/* Identificação */}
        <View style={styles.identificacao}>
          <View style={styles.identificacaoIcone}>
            <Stethoscope size={21} color="#2563EB" />
          </View>

          <View style={styles.identificacaoTexto}>
            <Text style={styles.identificacaoTitulo}>
              Bloqueio #{String(bloqueio.id || 24).padStart(3, "0")}
            </Text>
            <Text style={styles.identificacaoDescricao}>
              Gerenciamento da agenda médica
            </Text>
          </View>

          <View
            style={[
              styles.status,
              bloqueio.ativo
                ? styles.statusAtivo
                : styles.statusInativo,
            ]}
          >
            <View
              style={[
                styles.statusPonto,
                bloqueio.ativo
                  ? styles.pontoAtivo
                  : styles.pontoInativo,
              ]}
            />
            <Text
              style={[
                styles.statusTexto,
                !bloqueio.ativo && styles.statusTextoInativo,
              ]}
            >
              {bloqueio.ativo ? "Ativo" : "Inativo"}
            </Text>
          </View>
        </View>

        {/* Motivo */}
        <View style={styles.secao}>
          <View style={styles.secaoCabecalho}>
            <View style={styles.iconeSecao}>
              <FileText size={19} color="#2563EB" />
            </View>
            <View>
              <Text style={styles.tituloSecao}>Motivo do bloqueio</Text>
              <Text style={styles.descricaoSecao}>
                Informe por que o horário ficará indisponível
              </Text>
            </View>
          </View>

          <Text style={styles.label}>Motivo</Text>

          <TextInput
            style={styles.inputMotivo}
            value={motivo}
            onChangeText={setMotivo}
            placeholder="Ex: Compromisso pessoal"
            placeholderTextColor="#94A3B8"
            multiline
            maxLength={255}
            textAlignVertical="top"
          />

          <Text style={styles.contador}>
            {motivo.length}/255 caracteres
          </Text>

          <Text style={styles.labelSugestoes}>Sugestões rápidas</Text>

          <View style={styles.sugestoes}>
            {motivosSugeridos.map((item) => {
              const selecionado = motivo === item;

              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.chip,
                    selecionado && styles.chipSelecionado,
                  ]}
                  onPress={() => setMotivo(item)}
                >
                  <Text
                    style={[
                      styles.chipTexto,
                      selecionado && styles.chipTextoSelecionado,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Período */}
        <View style={styles.secao}>
          <View style={styles.secaoCabecalho}>
            <View style={styles.iconeSecao}>
              <CalendarDays size={19} color="#2563EB" />
            </View>
            <View>
              <Text style={styles.tituloSecao}>Período do bloqueio</Text>
              <Text style={styles.descricaoSecao}>
                Defina quando o médico ficará indisponível
              </Text>
            </View>
          </View>

          <Text style={styles.label}>Data de início</Text>

          <TouchableOpacity
            style={styles.campoData}
            onPress={() => setSeletor("dataInicio")}
          >
            <CalendarDays size={19} color="#64748B" />
            <Text style={styles.valorCampo}>
              {formatarData(dataInicio)}
            </Text>
            <Text style={styles.editarCampo}>Alterar</Text>
          </TouchableOpacity>

          <Text style={styles.label}>Data de término</Text>

          <TouchableOpacity
            style={styles.campoData}
            onPress={() => setSeletor("dataFim")}
          >
            <CalendarDays size={19} color="#64748B" />
            <Text style={styles.valorCampo}>
              {formatarData(dataFim)}
            </Text>
            <Text style={styles.editarCampo}>Alterar</Text>
          </TouchableOpacity>

          <View style={styles.divisor} />

          {/* Dia inteiro */}
          <View style={styles.linhaDiaInteiro}>
            <View style={styles.diaInteiroTexto}>
              <Text style={styles.tituloDiaInteiro}>
                Bloquear dia inteiro
              </Text>
              <Text style={styles.descricaoDiaInteiro}>
                Indisponibilidade durante todo o dia
              </Text>
            </View>

            <Switch
              value={diaInteiro}
              onValueChange={setDiaInteiro}
              trackColor={{ false: "#CBD5E1", true: "#93C5FD" }}
              thumbColor={diaInteiro ? "#2563EB" : "#F8FAFC"}
            />
          </View>

          {!diaInteiro && (
            <View style={styles.horarios}>
              <View style={styles.horarioItem}>
                <Text style={styles.label}>Horário inicial</Text>
                <TouchableOpacity
                  style={styles.campoHorario}
                  onPress={() => setSeletor("horaInicio")}
                >
                  <Clock3 size={18} color="#64748B" />
                  <Text style={styles.valorCampo}>
                    {formatarHora(horaInicio)}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.horarioItem}>
                <Text style={styles.label}>Horário final</Text>
                <TouchableOpacity
                  style={styles.campoHorario}
                  onPress={() => setSeletor("horaFim")}
                >
                  <Clock3 size={18} color="#64748B" />
                  <Text style={styles.valorCampo}>
                    {formatarHora(horaFim)}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Resumo */}
        <View style={styles.resumo}>
          <View style={styles.resumoCabecalho}>
            <View style={styles.iconeResumo}>
              <CalendarDays size={18} color="#2563EB" />
            </View>
            <Text style={styles.tituloResumo}>Resumo do bloqueio</Text>
          </View>

          <View style={styles.resumoLinha}>
            <Text style={styles.resumoLabel}>Motivo</Text>
            <Text style={styles.resumoValor}>
              {motivo.trim() || "Não informado"}
            </Text>
          </View>

          <View style={styles.resumoLinha}>
            <Text style={styles.resumoLabel}>Início</Text>
            <Text style={styles.resumoValor}>
              {formatarDataHora(inicioBloqueio)}
            </Text>
          </View>

          <View style={styles.resumoLinha}>
            <Text style={styles.resumoLabel}>Término</Text>
            <Text style={styles.resumoValor}>
              {formatarDataHora(fimBloqueio)}
            </Text>
          </View>

          {alteracoes && (
            <View style={styles.avisoAlteracao}>
              <AlertCircle size={16} color="#B45309" />
              <Text style={styles.avisoTexto}>
                Existem alterações não salvas
              </Text>
            </View>
          )}
        </View>

        {/* Botões */}
        <TouchableOpacity
          style={[
            styles.botaoSalvar,
            !alteracoes && styles.botaoSalvarSemAlteracao,
          ]}
          onPress={salvarAlteracoes}
        >
          <Check size={19} color="#FFFFFF" />
          <Text style={styles.textoBotaoSalvar}>
            Salvar alterações
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoCancelar}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.textoBotaoCancelar}>Cancelar</Text>
        </TouchableOpacity>

        <View style={styles.rodape}>
          <Text style={styles.textoRodape}>
            As alterações serão aplicadas à agenda do médico.
          </Text>
        </View>
      </ScrollView>

      {/* Seletores de data e horário */}
      {seletor && (
        <DateTimePicker
          value={
            seletor === "dataInicio"
              ? dataInicio
              : seletor === "dataFim"
              ? dataFim
              : seletor === "horaInicio"
              ? horaInicio
              : horaFim
          }
          mode={
            seletor === "dataInicio" || seletor === "dataFim"
              ? "date"
              : "time"
          }
          display={Platform.OS === "ios" ? "spinner" : "default"}
          minimumDate={
            seletor === "dataInicio"
              ? new Date(new Date().setHours(0, 0, 0, 0))
              : seletor === "dataFim"
              ? dataInicio
              : undefined
          }
          onChange={(event, valor) => {
            if (Platform.OS === "android") {
              if (event.type === "dismissed") {
                setSeletor(null);
                return;
              }

              if (valor) atualizarData(valor, seletor);
            } else if (valor) {
              atualizarData(valor, seletor);
            }
          }}
        />
      )}
    </View>
  );
}
