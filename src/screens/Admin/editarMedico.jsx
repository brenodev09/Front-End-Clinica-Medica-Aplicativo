
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import styles from '../../styles/Admin/cadastrarMedico';

/* ---------- Opções dos seletores ---------- */

const estados = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES',
  'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR',
  'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
  'SP', 'SE', 'TO',
];

// Opções temporárias para o layout.
// Posteriormente, serão substituídas pelos dados da API.
const especialidadesDisponiveis = [
  { id: 1, nome: 'Cardiologia' },
  { id: 2, nome: 'Pediatria' },
  { id: 3, nome: 'Psicologia' },
  { id: 4, nome: 'Dermatologia' },
  { id: 5, nome: 'Clínica Geral' },
  { id: 6, nome: 'Ortopedia' },
];

/* ---------- Componente de campo ---------- */

function Campo({
  label,
  valor,
  aoMudar,
  placeholder,
  teclado = 'default',
  maiusculas = false,
}) {
  return (
    <View style={styles.campoContainer}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        value={valor}
        onChangeText={aoMudar}
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        keyboardType={teclado}
        autoCapitalize={maiusculas ? 'characters' : 'sentences'}
        autoCorrect={false}
      />
    </View>
  );
}

/* ---------- Componente de seletor ---------- */

function Seletor({
  label,
  valor,
  placeholder,
  aoPressionar,
}) {
  return (
    <View style={styles.campoContainer}>
      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity
        style={styles.seletor}
        onPress={aoPressionar}
        activeOpacity={0.7}
      >
        <Text
          style={
            valor
              ? styles.textoSeletor
              : styles.placeholderSeletor
          }
        >
          {valor || placeholder}
        </Text>

        <Text style={styles.seta}>⌄</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ---------- Tela de edição ---------- */

export default function EditarMedico({ navigation, route }) {
  const medico = route?.params?.medico ?? {};

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [crm, setCrm] = useState('');
  const [uf, setUf] = useState('');
  const [especialidadeId, setEspecialidadeId] = useState(null);
  const [especialidadeNome, setEspecialidadeNome] = useState('');

  const [modalAberto, setModalAberto] = useState(false);
  const [tipoSelecao, setTipoSelecao] = useState('');
  const [opcoes, setOpcoes] = useState([]);

  // Preenche os campos se a tela receber os dados pela navegação.
  useEffect(() => {
    setNome(medico.nome ?? medico.usuario?.nome ?? '');
    setTelefone(medico.telefone ?? medico.usuario?.telefone ?? '');
    setCrm(medico.crm ?? '');
    setUf(medico.uf_crm ?? '');

    const idEspecialidade =
      medico.especialidade_id ??
      medico.especialidade?.id ??
      null;

    const nomeEspecialidade =
      medico.especialidade_nome ??
      medico.especialidade?.nome ??
      '';

    setEspecialidadeId(idEspecialidade);
    setEspecialidadeNome(
      nomeEspecialidade ||
        especialidadesDisponiveis.find(
          (item) => item.id === Number(idEspecialidade)
        )?.nome ||
        ''
    );
  }, [medico]);

  /* ---------- Abrir seletores ---------- */

  function abrirSelecao(tipo) {
    setTipoSelecao(tipo);

    if (tipo === 'uf') {
      setOpcoes(
        estados.map((estado) => ({
          valor: estado,
          label: estado,
        }))
      );
    } else {
      setOpcoes(
        especialidadesDisponiveis.map((item) => ({
          valor: item.id,
          label: item.nome,
        }))
      );
    }

    setModalAberto(true);
  }

  /* ---------- Selecionar opção ---------- */

  function selecionarOpcao(opcao) {
    if (tipoSelecao === 'uf') {
      setUf(opcao.valor);
    } else {
      setEspecialidadeId(opcao.valor);
      setEspecialidadeNome(opcao.label);
    }

    setModalAberto(false);
  }

  /* ---------- Botões ---------- */

  function salvarEdicao() {
    if (
      !nome.trim() ||
      !telefone.trim() ||
      !crm.trim() ||
      !uf ||
      !especialidadeId
    ) {
      Alert.alert(
        'Campos obrigatórios',
        'Preencha todos os campos antes de continuar.'
      );

      return;
    }

    // Integração com a API será implementada posteriormente.
    Alert.alert(
      'Tela de edição',
      'Os campos estão preenchidos corretamente. A integração para salvar as alterações será implementada posteriormente.'
    );
  }

  function cancelarEdicao() {
    navigation?.goBack();
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Cabeçalho */}

        <View style={styles.cabecalho}>
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={cancelarEdicao}
            activeOpacity={0.7}
          >
            <Text style={styles.iconeVoltar}>‹</Text>
          </TouchableOpacity>

          <View style={styles.textosCabecalho}>
            <Text style={styles.titulo}>Editar médico</Text>
            <Text style={styles.subtitulo}>
              Atualize os dados do profissional
            </Text>
          </View>
        </View>

        {/* Banner */}

        <View style={styles.banner}>
          <View style={styles.iconeBanner}>
            <Text style={styles.emojiMedico}>🩺</Text>
          </View>

          <View style={styles.textosBanner}>
            <Text style={styles.tituloBanner}>
              Dados profissionais
            </Text>

            <Text style={styles.subtituloBanner}>
              Mantenha as informações do médico atualizadas.
            </Text>
          </View>
        </View>

        {/* Dados pessoais */}

        <View style={styles.secao}>
          <View style={styles.tituloSecaoContainer}>
            <View style={styles.linhaAzul} />
            <Text style={styles.tituloSecao}>
              Informações pessoais
            </Text>
          </View>

          <Campo
            label="Nome completo"
            valor={nome}
            aoMudar={setNome}
            placeholder="Digite o nome completo"
          />

          <Campo
            label="Telefone"
            valor={telefone}
            aoMudar={setTelefone}
            placeholder="(00) 00000-0000"
            teclado="phone-pad"
          />
        </View>

        {/* Dados profissionais */}

        <View style={styles.secao}>
          <View style={styles.tituloSecaoContainer}>
            <View style={styles.linhaAzul} />
            <Text style={styles.tituloSecao}>
              Informações profissionais
            </Text>
          </View>

          <View style={styles.linhaCampos}>
            <View style={styles.campoCrm}>
              <Campo
                label="CRM"
                valor={crm}
                aoMudar={setCrm}
                placeholder="Número do CRM"
                teclado="default"
              />
            </View>

            <View style={styles.campoUf}>
              <Seletor
                label="UF"
                valor={uf}
                placeholder="UF"
                aoPressionar={() => abrirSelecao('uf')}
              />
            </View>
          </View>

          <Seletor
            label="Especialidade médica"
            valor={especialidadeNome}
            placeholder="Selecione a especialidade"
            aoPressionar={() => abrirSelecao('especialidade')}
          />
        </View>

        {/* Ações */}

        <View style={styles.acoes}>
          <TouchableOpacity
            style={styles.botaoCadastrar}
            onPress={salvarEdicao}
            activeOpacity={0.8}
          >
            <Text style={styles.textoBotaoCadastrar}>
              Salvar alterações
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={cancelarEdicao}
            activeOpacity={0.8}
          >
            <Text style={styles.textoBotaoCancelar}>
              Cancelar
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal dos seletores */}

      <Modal
        visible={modalAberto}
        transparent
        animationType="fade"
        onRequestClose={() => setModalAberto(false)}
      >
        <View style={styles.fundoModal}>
          <View style={styles.conteudoModal}>
            <View style={styles.cabecalhoModal}>
              <Text style={styles.tituloModal}>
                {tipoSelecao === 'uf'
                  ? 'Selecione a UF'
                  : 'Selecione a especialidade'}
              </Text>

              <TouchableOpacity
                style={styles.fecharModal}
                onPress={() => setModalAberto(false)}
              >
                <Text>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.listaOpcoes}
              keyboardShouldPersistTaps="handled"
            >
              {opcoes.map((opcao) => (
                <TouchableOpacity
                  key={String(opcao.valor)}
                  style={styles.opcaoModal}
                  onPress={() => selecionarOpcao(opcao)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.textoOpcao}>
                    {opcao.label}
                  </Text>

                  <Text style={styles.setaOpcao}>›</Text>
                </TouchableOpacity>
              ))}

              {opcoes.length === 0 && (
                <Text style={styles.textoOpcao}>
                  Nenhuma opção disponível.
                </Text>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}
