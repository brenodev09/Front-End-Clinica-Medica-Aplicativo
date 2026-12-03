import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
  Platform,
  StatusBar,
  ActivityIndicator,
  StyleSheet,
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

import { api } from "../../services/api";
import styles from "../../styles/Admin/editarBloqueioAgenda";

// Caminho em que o router de bloqueios de agenda está montado no index.js do backend
const ROTA_BLOQUEIOS = "/bloqueiosAgendaMedico";

const ehWeb = Platform.OS === "web";

const motivosSugeridos = [
  "Compromisso pessoal",
  "Férias",
  "Reunião",
  "Congresso médico",
  "Indisponibilidade",
];

const estilosLocais = StyleSheet.create({
  erroCaixa: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: "#FCE8E8",
    borderWidth: 1,
    borderColor: "#F0C4C4",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  erroTexto: {
    flex: 1,
    color: "#B54A4A",
    fontSize: 13,
    lineHeight: 18,
  },
});

// Estilo dos <input> nativos do navegador (usados apenas na web)
const estiloInputWeb = {
  flex: 1,
  minWidth: 0,
  border: "none",
  outline: "none",
  background: "transparent",
  padding: 0,
  fontSize: 15,
  fontFamily: "inherit",
  color: "#1D3329",
};

const dois = (n) => String(n).padStart(2, "0");

// Aceita "2026-11-10 08:00:00" e ISO com fuso ("2026-11-10T11:00:00.000Z")
function converterData(valor) {
  if (!valor) return new Date();

  const texto = String(valor);

  if (/Z$|[+-]\d{2}:\d{2}$/.test(texto)) {
    return new Date(texto);
  }

  // Evita interpretações de fuso horário ao receber DATETIME do MySQL.
  const [data, hora = "00:00:00"] = texto.replace("T", " ").split(" ");
  const [ano, mes, dia] = data.split("-").map(Number);
  const [h, m, s] = hora.split(":").map(Number);

  return new Date(ano, mes - 1, dia, h || 0, m || 0, s || 0);
}

function combinarDataHora(data, hora) {
  const resultado = new Date(data);
  resultado.setHours(hora.getHours(), hora.getMinutes(), 0, 0);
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
  return (
    `${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())} ` +
    `${dois(data.getHours())}:${dois(data.getMinutes())}:${dois(data.getSeconds())}`
  );
}

// Formatos exigidos pelos <input type="date"> e <input type="time"> do navegador
const paraInputData = (data) =>
  `${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())}`;

const paraInputHora = (data) => `${dois(data.getHours())}:${dois(data.getMinutes())}`;

function inicioDoDia(data) {
  const resultado = new Date(data);
  resultado.setHours(0, 0, 0, 0);
  return resultado;
}

// A API responde com { erro } em algumas rotas e { mensagem } em outras
function obterMensagemErro(erro, padrao) {
  const dados = erro?.response?.data;

  if (dados?.erro || dados?.mensagem) {
    return dados.erro ?? dados.mensagem;
  }

  if (erro?.response) {
    return `O servidor respondeu com erro ${erro.response.status}.`;
  }

  if (erro?.message === "Network Error") {
    return "Não foi possível conectar ao servidor. Verifique sua conexão.";
  }

  return padrao;
}

// Campo de data/hora para o navegador (o DateTimePicker não funciona na web)
function InputWeb({ tipo, valor, minimo, aoAlterar }) {
  const alterar = (evento) => {
    const texto = evento.target.value;

    if (!texto) return;

    const novo = new Date(valor);

    if (tipo === "date") {
      const [ano, mes, dia] = texto.split("-").map(Number);
      novo.setFullYear(ano, mes - 1, dia);
    } else {
      const [hora, minuto] = texto.split(":").map(Number);
      novo.setHours(hora, minuto, 0, 0);
    }

    aoAlterar(novo);
  };

  return (
    <input
      type={tipo}
      value={tipo === "date" ? paraInputData(valor) : paraInputHora(valor)}
      min={tipo === "date" && minimo ? paraInputData(minimo) : undefined}
      onChange={alterar}
      style={estiloInputWeb}
    />
  );
}

export default function EditarBloqueio({ navigation, route }) {
  const bloqueio = route?.params?.bloqueio ?? {};
  const nomeMedico = route?.params?.nome;

  const medicoId = Number(bloqueio.medico_id ?? route?.params?.medicoId);
  const ativo =
    bloqueio.ativo === 1 || bloqueio.ativo === true || bloqueio.ativo === "1";

  const original = useMemo(
    () => ({
      inicio: converterData(bloqueio.data_hora_inicio),
      fim: converterData(bloqueio.data_hora_fim),
    }),
    [bloqueio]
  );

  const [motivo, setMotivo] = useState(bloqueio.motivo || "");
  const [dataInicio, setDataInicio] = useState(original.inicio);
  const [dataFim, setDataFim] = useState(original.fim);
  const [horaInicio, setHoraInicio] = useState(original.inicio);
  const [horaFim, setHoraFim] = useState(original.fim);
  const [diaInteiro, setDiaInteiro] = useState(
    original.inicio.getHours() === 0 &&
      original.inicio.getMinutes() === 0 &&
      original.fim.getHours() === 23 &&
      original.fim.getMinutes() === 59
  );

  const [seletor, setSeletor] = useState(null);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  const inicioBloqueio = useMemo(
    () =>
      combinarDataHora(
        dataInicio,
        diaInteiro ? new Date(0, 0, 0, 0, 0) : horaInicio
      ),
    [dataInicio, horaInicio, diaInteiro]
  );

  const fimBloqueio = useMemo(
    () =>
      combinarDataHora(
        dataFim,
        diaInteiro ? new Date(0, 0, 0, 23, 59) : horaFim
      ),
    [dataFim, horaFim, diaInteiro]
  );

  const alteracoes =
    motivo.trim() !== (bloqueio.motivo || "") ||
    inicioBloqueio.getTime() !== original.inicio.getTime() ||
    fimBloqueio.getTime() !== original.fim.getTime();

  // A mensagem de erro some assim que o usuário altera qualquer campo
  useEffect(() => {
    setErro("");
  }, [motivo, inicioBloqueio, fimBloqueio]);

  function atualizarData(valor, tipo) {
    setSeletor(null);

    if (!valor) return;

    if (tipo === "dataInicio") {
      setDataInicio(valor);

      if (inicioDoDia(valor) > inicioDoDia(dataFim)) {
        setDataFim(valor);
      }
    }

    if (tipo === "dataFim") setDataFim(valor);
    if (tipo === "horaInicio") setHoraInicio(valor);
    if (tipo === "horaFim") setHoraFim(valor);
  }

  // Retorna a mensagem de erro, ou "" quando o formulário é válido
  function validarFormulario() {
    if (!ativo) {
      return "Este bloqueio está inativo. Ative-o antes de editar.";
    }

    if (!motivo.trim()) {
      return "Informe o motivo do bloqueio.";
    }

    // Só exige data futura se o início foi alterado (permite corrigir bloqueios em andamento)
    if (
      inicioBloqueio.getTime() !== original.inicio.getTime() &&
      inicioDoDia(dataInicio) < inicioDoDia(new Date())
    ) {
      return "A data inicial não pode ser anterior ao dia atual.";
    }

    if (inicioBloqueio >= fimBloqueio) {
      return "A data e o horário de término devem ser posteriores ao início.";
    }

    if (!alteracoes) {
      return "Você não modificou nenhuma informação deste bloqueio.";
    }

    return "";
  }

  async function salvarAlteracoes() {
    if (salvando) return;

    const mensagem = validarFormulario();

    if (mensagem) {
      setErro(mensagem);
      return;
    }

    setSalvando(true);
    setErro("");

    try {
      await api.put(`${ROTA_BLOQUEIOS}/${bloqueio.id}`, {
        id_medico: medicoId,
        data_hora_inicio: formatarParaBanco(inicioBloqueio),
        data_hora_fim: formatarParaBanco(fimBloqueio),
        motivo: motivo.trim(),
      });

      // A tela de gerenciamento recarrega a lista ao receber foco
      navigation.goBack();
    } catch (e) {
      console.error(
        "Erro ao editar bloqueio:",
        e.response?.status,
        e.response?.data ?? e.message
      );

      setErro(obterMensagemErro(e, "Não foi possível salvar as alterações."));
    } finally {
      setSalvando(false);
    }
  }

  if (!bloqueio.id) {
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.conteudo}>
          <View style={estilosLocais.erroCaixa}>
            <AlertCircle size={16} color="#B54A4A" />
            <Text style={estilosLocais.erroTexto}>
              Bloqueio não identificado. Volte à lista e selecione um bloqueio.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.textoBotaoCancelar}>Voltar</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#EFF0EE" />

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
            <ArrowLeft size={22} color="#2F4439" />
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
            <Stethoscope size={21} color="#2B5443" />
          </View>

          <View style={styles.identificacaoTexto}>
            <Text style={styles.identificacaoTitulo}>
              Bloqueio #{String(bloqueio.id).padStart(3, "0")}
            </Text>
            {nomeMedico ? (
              <Text style={styles.identificacaoDescricao}>{nomeMedico}</Text>
            ) : null}
          </View>

          <View
            style={[
              styles.status,
              ativo ? styles.statusAtivo : styles.statusInativo,
            ]}
          >
            <View
              style={[
                styles.statusPonto,
                ativo ? styles.pontoAtivo : styles.pontoInativo,
              ]}
            />
            <Text
              style={[
                styles.statusTexto,
                !ativo && styles.statusTextoInativo,
              ]}
            >
              {ativo ? "Ativo" : "Inativo"}
            </Text>
          </View>
        </View>

        {/* Motivo */}
        <View style={styles.secao}>
          <View style={styles.secaoCabecalho}>
            <View style={styles.iconeSecao}>
              <FileText size={19} color="#2B5443" />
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
            placeholderTextColor="#93A399"
            multiline
            maxLength={255}
            textAlignVertical="top"
          />

          <Text style={styles.contador}>{motivo.length}/255 caracteres</Text>

          <Text style={styles.labelSugestoes}>Sugestões rápidas</Text>

          <View style={styles.sugestoes}>
            {motivosSugeridos.map((item) => {
              const selecionado = motivo === item;

              return (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, selecionado && styles.chipSelecionado]}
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
              <CalendarDays size={19} color="#2B5443" />
            </View>
            <View>
              <Text style={styles.tituloSecao}>Período do bloqueio</Text>
              <Text style={styles.descricaoSecao}>
                Defina quando o médico ficará indisponível
              </Text>
            </View>
          </View>

          <Text style={styles.label}>Data de início</Text>

          {ehWeb ? (
            <View style={styles.campoData}>
              <CalendarDays size={19} color="#6B7D73" />
              <InputWeb
                tipo="date"
                valor={dataInicio}
                minimo={new Date()}
                aoAlterar={(valor) => atualizarData(valor, "dataInicio")}
              />
            </View>
          ) : (
            <TouchableOpacity
              style={styles.campoData}
              onPress={() => setSeletor("dataInicio")}
            >
              <CalendarDays size={19} color="#6B7D73" />
              <Text style={styles.valorCampo}>{formatarData(dataInicio)}</Text>
              <Text style={styles.editarCampo}>Alterar</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.label}>Data de término</Text>

          {ehWeb ? (
            <View style={styles.campoData}>
              <CalendarDays size={19} color="#6B7D73" />
              <InputWeb
                tipo="date"
                valor={dataFim}
                minimo={dataInicio}
                aoAlterar={(valor) => atualizarData(valor, "dataFim")}
              />
            </View>
          ) : (
            <TouchableOpacity
              style={styles.campoData}
              onPress={() => setSeletor("dataFim")}
            >
              <CalendarDays size={19} color="#6B7D73" />
              <Text style={styles.valorCampo}>{formatarData(dataFim)}</Text>
              <Text style={styles.editarCampo}>Alterar</Text>
            </TouchableOpacity>
          )}

          <View style={styles.divisor} />

          {/* Dia inteiro */}
          <View style={styles.linhaDiaInteiro}>
            <View style={styles.diaInteiroTexto}>
              <Text style={styles.tituloDiaInteiro}>Bloquear dia inteiro</Text>
              <Text style={styles.descricaoDiaInteiro}>
                Indisponibilidade durante todo o dia
              </Text>
            </View>

            <Switch
              value={diaInteiro}
              onValueChange={setDiaInteiro}
              trackColor={{ false: "#C9D4CC", true: "#BFDCCB" }}
              thumbColor={diaInteiro ? "#2B5443" : "#EFF0EE"}
            />
          </View>

          {!diaInteiro && (
            <View style={styles.horarios}>
              <View style={styles.horarioItem}>
                <Text style={styles.label}>Horário inicial</Text>

                {ehWeb ? (
                  <View style={styles.campoHorario}>
                    <Clock3 size={18} color="#6B7D73" />
                    <InputWeb
                      tipo="time"
                      valor={horaInicio}
                      aoAlterar={(valor) => atualizarData(valor, "horaInicio")}
                    />
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.campoHorario}
                    onPress={() => setSeletor("horaInicio")}
                  >
                    <Clock3 size={18} color="#6B7D73" />
                    <Text style={styles.valorCampo}>
                      {formatarHora(horaInicio)}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.horarioItem}>
                <Text style={styles.label}>Horário final</Text>

                {ehWeb ? (
                  <View style={styles.campoHorario}>
                    <Clock3 size={18} color="#6B7D73" />
                    <InputWeb
                      tipo="time"
                      valor={horaFim}
                      aoAlterar={(valor) => atualizarData(valor, "horaFim")}
                    />
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.campoHorario}
                    onPress={() => setSeletor("horaFim")}
                  >
                    <Clock3 size={18} color="#6B7D73" />
                    <Text style={styles.valorCampo}>
                      {formatarHora(horaFim)}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}
        </View>

        {/* Resumo */}
        <View style={styles.resumo}>
          <View style={styles.resumoCabecalho}>
            <View style={styles.iconeResumo}>
              <CalendarDays size={18} color="#2B5443" />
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
              <AlertCircle size={16} color="#B8802F" />
              <Text style={styles.avisoTexto}>
                Existem alterações não salvas
              </Text>
            </View>
          )}
        </View>

        {/* Erro */}
        {erro ? (
          <View style={estilosLocais.erroCaixa} accessibilityRole="alert">
            <AlertCircle size={16} color="#B54A4A" />
            <Text style={estilosLocais.erroTexto}>{erro}</Text>
          </View>
        ) : null}

        {/* Botões */}
        <TouchableOpacity
          style={[
            styles.botaoSalvar,
            !alteracoes && styles.botaoSalvarSemAlteracao,
          ]}
          onPress={salvarAlteracoes}
          disabled={salvando}
          activeOpacity={0.8}
        >
          {salvando ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Check size={19} color="#FFFFFF" />
          )}
          <Text style={styles.textoBotaoSalvar}>
            {salvando ? "Salvando..." : "Salvar alterações"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoCancelar}
          onPress={() => navigation.goBack()}
          disabled={salvando}
        >
          <Text style={styles.textoBotaoCancelar}>Cancelar</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Seletores de data e horário (Android e iOS) */}
      {!ehWeb && seletor && (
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
            seletor === "dataInicio" || seletor === "dataFim" ? "date" : "time"
          }
          display={Platform.OS === "ios" ? "spinner" : "default"}
          minimumDate={
            seletor === "dataInicio"
              ? inicioDoDia(new Date())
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