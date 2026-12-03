
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import styles from '../../styles/Admin/cadastrarMedico';
import { api } from '../../services/api';
import { montarDadosMedico, urlFotoMedico } from '../../services/medicos';
import FotoPerfilMedico from '../../components/FotoPerfilMedico';

/* ---------- Opções dos seletores ---------- */

const estados = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES',
  'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR',
  'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
  'SP', 'SE', 'TO',
];

// As especialidades serão carregadas da API.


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
        placeholderTextColor="#93A399"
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
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [crm, setCrm] = useState('');
  const [uf, setUf] = useState('');
  const [especialidadeId, setEspecialidadeId] = useState(null);
  const [especialidadeNome, setEspecialidadeNome] = useState('');
  const [senha, setSenha] = useState('');
  const [fotoAtual, setFotoAtual] = useState(() => urlFotoMedico(medico.foto_perfil ?? medico.foto));
  const [fotoNova, setFotoNova] = useState(null);
  const [processandoFoto, setProcessandoFoto] = useState(false);
  const [erroEnvio, setErroEnvio] = useState('');
  const [especialidadesDisponiveis, setEspecialidadesDisponiveis] = useState([]);
  const [salvando, setSalvando] = useState(false);
  const [carregando, setCarregando] = useState(true);

  const [modalAberto, setModalAberto] = useState(false);
  const [tipoSelecao, setTipoSelecao] = useState('');
  const [opcoes, setOpcoes] = useState([]);

  const medicoId = medico.id ?? route?.params?.medicoId;

  // Busca os dados atualizados do médico e as especialidades da API.
  useEffect(() => {
    let ativo = true;

    setCarregando(true);
    setFotoNova(null);
    setProcessandoFoto(false);
    setErroEnvio('');

    async function carregarDados() {
      if (!medicoId) {
        setCarregando(false);
        Alert.alert(
          'Médico não identificado',
          'Não foi recebido o ID do médico para edição.',
          [{ text: 'Voltar', onPress: () => navigation?.goBack() }]
        );
        return;
      }

      try {
        const [respostaMedico, respostaEspecialidades] = await Promise.all([
          api.get(`/medicos/${medicoId}`),
          api.get('/especialidades'),
        ]);

        if (!ativo) return;

        const dados = respostaMedico.data?.medico ?? respostaMedico.data;
        const listaEspecialidades = Array.isArray(respostaEspecialidades.data)
          ? respostaEspecialidades.data
          : respostaEspecialidades.data?.especialidades ?? [];

        setEspecialidadesDisponiveis(
          listaEspecialidades.filter((item) => item.ativo === undefined || Boolean(item.ativo))
        );

        setNome(dados.nome ?? dados.usuario?.nome ?? medico.nome ?? '');
        setEmail(dados.email ?? dados.usuario?.email ?? medico.email ?? '');
        setCpf(dados.cpf ?? dados.usuario?.cpf ?? medico.cpf ?? '');
        setTelefone(dados.telefone ?? dados.usuario?.telefone ?? medico.telefone ?? '');
        setCrm(dados.crm ?? medico.crm ?? '');
        setUf(dados.uf_crm ?? medico.uf_crm ?? '');
        setFotoAtual(urlFotoMedico(dados.foto_perfil ?? dados.foto));

        const idEspecialidade =
          dados.especialidade_id ??
          dados.especialidade?.id ??
          medico.especialidade_id ??
          null;

        const especialidadeEncontrada = listaEspecialidades.find(
          (item) => Number(item.id) === Number(idEspecialidade)
        );

        setEspecialidadeId(idEspecialidade);
        setEspecialidadeNome(
          dados.especialidade_nome ??
          dados.especialidade?.nome ??
          especialidadeEncontrada?.nome ??
          dados.especialidade ??
          medico.especialidade_nome ??
          ''
        );
      } catch (error) {
        console.error('Erro ao carregar dados do médico:', error);
        Alert.alert(
          'Erro',
          error.response?.data?.erro ??
          'Não foi possível carregar os dados do médico e as especialidades.'
        );
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregarDados();

    return () => {
      ativo = false;
    };
  }, [medicoId]);

  /* ---------- Abrir seletores ---------- */

  function abrirSelecao(tipo) {
    if (tipo === 'especialidade' && especialidadesDisponiveis.length === 0) {
      Alert.alert('Sem especialidades', 'Não há especialidades disponíveis para selecionar.');
      return;
    }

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

  async function salvarEdicao() {
    if (salvando || carregando || processandoFoto) return;
    setErroEnvio('');
    if (!medicoId) {
      Alert.alert('Erro', 'Não foi possível identificar o médico que será editado.');
      return;
    }

    if (
      !nome.trim() ||
      !email.trim() ||
      !cpf.trim() ||
      !telefone.trim() ||
      !crm.trim() ||
      !uf ||
      !especialidadeId
    ) {
      Alert.alert(
        'Campos obrigatórios',
        'Preencha nome, e-mail, CPF, telefone, CRM, UF e especialidade.'
      );
      return;
    }

    if (senha.length > 0 && senha.length < 8) {
      Alert.alert('Senha inválida', 'A nova senha deve possuir pelo menos 8 caracteres.');
      return;
    }

    const dadosMedico = {
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      cpf: cpf.trim(),
      telefone: telefone.trim(),
      crm: crm.trim(),
      uf_crm: uf.trim().toUpperCase(),
      especialidade_id: Number(especialidadeId),
    };

    // A senha só é enviada se o administrador preencher o campo.
    if (senha.length > 0) {
      dadosMedico.senha = senha;
    }

    try {
      setSalvando(true);
      await api.put(`/medicos/${medicoId}`, montarDadosMedico(dadosMedico, fotoNova));
      navigation.goBack();
    } catch (error) {
      const mensagem = error.response?.data?.erro ??
        'Não foi possível salvar as alterações. Verifique sua conexão e tente novamente.';
      if (Platform.OS === 'web') setErroEnvio(mensagem);
      else Alert.alert('Erro ao editar médico', mensagem);
    } finally {
      setSalvando(false);
    }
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

        <FotoPerfilMedico
          key={medicoId}
          fotoAtual={fotoAtual}
          fotoNova={fotoNova}
          onFotoNova={setFotoNova}
          processando={processandoFoto}
          onProcessando={setProcessandoFoto}
          disabled={carregando || salvando}
        />

        {/* Dados pessoais */}

        <View style={styles.secao}>
          <View style={styles.tituloSecaoContainer}>
            <View style={styles.linhaMarca} />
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
            label="E-mail"
            valor={email}
            aoMudar={setEmail}
            placeholder="medico@clinica.com"
            teclado="email-address"
          />

          <Campo
            label="CPF"
            valor={cpf}
            aoMudar={setCpf}
            placeholder="Digite o CPF"
            teclado="numeric"
          />

          <Campo
            label="Telefone"
            valor={telefone}
            aoMudar={setTelefone}
            placeholder="(00) 00000-0000"
            teclado="phone-pad"
          />

          <Campo
            label="Nova senha (opcional)"
            valor={senha}
            aoMudar={setSenha}
            placeholder="Deixe em branco para manter a senha atual"
          />
        </View>

        {/* Dados profissionais */}

        <View style={styles.secao}>
          <View style={styles.tituloSecaoContainer}>
            <View style={styles.linhaMarca} />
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

        {erroEnvio ? (
          <Text style={styles.erroEnvio} accessibilityRole="alert">{erroEnvio}</Text>
        ) : null}

        {/* Ações */}

        <View style={styles.acoes}>
          <TouchableOpacity
            onPress={salvarEdicao}
            activeOpacity={0.8}
            disabled={salvando || carregando || processandoFoto}
            style={[
              styles.botaoCadastrar,
              (salvando || carregando || processandoFoto) && { opacity: 0.6 },
            ]}
          >
            <Text style={styles.textoBotaoCadastrar}>
              {carregando ? 'Carregando...' : salvando ? 'Salvando...' : 'Salvar alterações'}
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
