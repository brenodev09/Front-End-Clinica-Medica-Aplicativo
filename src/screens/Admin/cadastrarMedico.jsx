
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Modal,
  Pressable,
  Alert,
} from 'react-native';

import styles from "../../styles/Admin/cadastrarMedico";

const especialidades = [
  'Cardiologia',
  'Dermatologia',
  'Ginecologia',
  'Neurologia',
  'Pediatria',
  'Psicologia',
  'Psiquiatria',
  'Ortopedia',
];

const estados = [
  'SP', 'RJ', 'MG', 'ES', 'PR', 'SC', 'RS',
  'GO', 'MT', 'MS', 'BA', 'PE', 'CE', 'DF',
  'AM', 'PA', 'RO', 'RR', 'AP', 'AC', 'TO',
  'MA', 'PI', 'RN', 'PB', 'AL', 'SE',
];

export default function CadastroMedico({ navigation }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [crm, setCrm] = useState('');
  const [uf, setUf] = useState('');
  const [especialidade, setEspecialidade] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const [modalAberto, setModalAberto] = useState(false);
  const [tipoSelecao, setTipoSelecao] = useState('');
  const [opcoes, setOpcoes] = useState([]);

  function abrirSelecao(tipo) {
    setTipoSelecao(tipo);
    setOpcoes(tipo === 'uf' ? estados : especialidades);
    setModalAberto(true);
  }

  function selecionarOpcao(opcao) {
    if (tipoSelecao === 'uf') {
      setUf(opcao);
    } else {
      setEspecialidade(opcao);
    }

    setModalAberto(false);
  }

  function cadastrarMedico() {
    Alert.alert(
      'Cadastro demonstrativo',
      'A parte visual está funcionando! A integração com o backend será implementada depois.'
    );
  }

  function cancelarCadastro() {
    Alert.alert(
      'Cancelar cadastro',
      'Deseja voltar para a tela anterior?',
      [
        { text: 'Continuar preenchendo', style: 'cancel' },
        {
          text: 'Voltar',
          onPress: () => navigation?.goBack(),
        },
      ]
    );
  }

  function Campo({
    label,
    placeholder,
    value,
    onChangeText,
    keyboardType = 'default',
    autoCapitalize = 'sentences',
    secureTextEntry = false,
    maxLength,
  }) {
    return (
      <View style={styles.campoContainer}>
        <Text style={styles.label}>{label}</Text>

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          secureTextEntry={secureTextEntry}
          maxLength={maxLength}
        />
      </View>
    );
  }

  function Seletor({ label, valor, placeholder, aoPressionar }) {
    return (
      <View style={styles.campoContainer}>
        <Text style={styles.label}>{label}</Text>

        <TouchableOpacity
          style={styles.seletor}
          onPress={aoPressionar}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.textoSeletor,
              !valor && styles.placeholderSeletor,
            ]}
          >
            {valor || placeholder}
          </Text>

          <Text style={styles.seta}>⌄</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F8FAFC"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cabeçalho */}
        <View style={styles.cabecalho}>
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() => navigation?.goBack()}
            activeOpacity={0.7}
          >
            <Text style={styles.iconeVoltar}>‹</Text>
          </TouchableOpacity>

          <View style={styles.textosCabecalho}>
            <Text style={styles.titulo}>Cadastrar médico</Text>
            <Text style={styles.subtitulo}>
              Preencha os dados do profissional.
            </Text>
          </View>
        </View>

        {/* Identificação visual */}
        <View style={styles.banner}>
          <View style={styles.iconeBanner}>
            <Text style={styles.emojiMedico}>⚕</Text>
          </View>

          <View style={styles.textosBanner}>
            <Text style={styles.tituloBanner}>
              Novo profissional
            </Text>
            <Text style={styles.subtituloBanner}>
              Cadastre os dados pessoais e profissionais.
            </Text>
          </View>
        </View>

        {/* Dados pessoais */}
        <View style={styles.secao}>
          <View style={styles.tituloSecaoContainer}>
            <View style={styles.linhaAzul} />
            <Text style={styles.tituloSecao}>Dados pessoais</Text>
          </View>

          <Campo
            label="Nome completo"
            placeholder="Ex.: Dr. João da Silva"
            value={nome}
            onChangeText={setNome}
          />

          <Campo
            label="CPF"
            placeholder="Digite o CPF"
            value={cpf}
            onChangeText={setCpf}
            keyboardType="numeric"
            maxLength={14}
          />

          <Campo
            label="Telefone"
            placeholder="(16) 99999-9999"
            value={telefone}
            onChangeText={setTelefone}
            keyboardType="phone-pad"
            maxLength={15}
          />

          <Campo
            label="E-mail"
            placeholder="medico@exemplo.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Dados profissionais */}
        <View style={styles.secao}>
          <View style={styles.tituloSecaoContainer}>
            <View style={styles.linhaAzul} />
            <Text style={styles.tituloSecao}>
              Dados profissionais
            </Text>
          </View>

          <View style={styles.linhaCampos}>
            <View style={styles.campoCrm}>
              <Campo
                label="Número do CRM"
                placeholder="Ex.: 123456"
                value={crm}
                onChangeText={setCrm}
                keyboardType="numeric"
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
            valor={especialidade}
            placeholder="Selecione a especialidade"
            aoPressionar={() => abrirSelecao('especialidade')}
          />
        </View>

        {/* Acesso à conta */}
        <View style={styles.secao}>
          <View style={styles.tituloSecaoContainer}>
            <View style={styles.linhaAzul} />
            <Text style={styles.tituloSecao}>Acesso à conta</Text>
          </View>

          <View style={styles.campoContainer}>
            <Text style={styles.label}>Senha inicial</Text>

            <View style={styles.campoSenha}>
              <TextInput
                style={styles.inputSenha}
                placeholder="Crie uma senha inicial"
                placeholderTextColor="#94A3B8"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!mostrarSenha}
                autoCapitalize="none"
              />

              <TouchableOpacity
                onPress={() => setMostrarSenha(!mostrarSenha)}
                style={styles.botaoMostrarSenha}
              >
                <Text style={styles.textoMostrarSenha}>
                  {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.ajudaSenha}>
              O profissional poderá alterar a senha posteriormente.
            </Text>
          </View>
        </View>

        {/* Ações */}
        <View style={styles.acoes}>
          <TouchableOpacity
            style={styles.botaoCadastrar}
            onPress={cadastrarMedico}
            activeOpacity={0.8}
          >
            <Text style={styles.textoBotaoCadastrar}>
              +  Cadastrar médico
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={cancelarCadastro}
            activeOpacity={0.8}
          >
            <Text style={styles.textoBotaoCancelar}>
              Cancelar
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal de seleção */}
      <Modal
        visible={modalAberto}
        transparent
        animationType="fade"
        onRequestClose={() => setModalAberto(false)}
      >
        <Pressable
          style={styles.fundoModal}
          onPress={() => setModalAberto(false)}
        >
          <Pressable
            style={styles.conteudoModal}
            onPress={(event) => event.stopPropagation()}
          >
            <View style={styles.cabecalhoModal}>
              <Text style={styles.tituloModal}>
                {tipoSelecao === 'uf'
                  ? 'Selecione o estado'
                  : 'Selecione a especialidade'}
              </Text>

              <TouchableOpacity
                onPress={() => setModalAberto(false)}
              >
                <Text style={styles.fecharModal}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.listaOpcoes}>
              {opcoes.map((opcao) => (
                <TouchableOpacity
                  key={opcao}
                  style={styles.opcaoModal}
                  onPress={() => selecionarOpcao(opcao)}
                >
                  <Text style={styles.textoOpcao}>{opcao}</Text>
                  <Text style={styles.setaOpcao}>›</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}
