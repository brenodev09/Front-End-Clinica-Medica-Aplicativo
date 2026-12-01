import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from "@react-navigation/native";
import { styles, cores } from '../../styles/user/perfil';
import { useProximaConsulta } from '../../hooks/useProximaConsulta';
import { useAuth } from "../../context/authContext"
import { OPCOES_SEXO, mascaraTelefone, isoParaBr } from '../../utils/formularios';

/* ---------- Dados de exemplo (apenas visual) ---------- */
const estatisticas = [
  { id: 'consultas', icone: 'calendar-outline', numero: 18, rotulo: 'Consultas' },
  { id: 'exames', icone: 'flask-outline', numero: 12, rotulo: 'Exames' },
  { id: 'especialistas', icone: 'people-outline', numero: 6, rotulo: 'Especialistas' },
];

const dadosSaude = [
  { id: 'sangue', icone: 'water-outline', rotulo: 'Tipo sanguíneo', valor: 'O+', unidade: '' },
  { id: 'altura', icone: 'resize-outline', rotulo: 'Altura', valor: '1,68', unidade: ' m' },
  { id: 'peso', icone: 'barbell-outline', rotulo: 'Peso', valor: '64', unidade: ' kg' },
  { id: 'imc', icone: 'pulse-outline', rotulo: 'IMC', valor: '22,7', unidade: '' },
];

const menu = [
  { id: 'dados', icone: 'person-outline', titulo: 'Dados Pessoais' },
  { id: 'consultas', icone: 'calendar-outline', titulo: 'Minhas Consultas' },
  { id: 'exames', icone: 'document-text-outline', titulo: 'Exames' },
  { id: 'convenios', icone: 'shield-checkmark-outline', titulo: 'Convênios' },
  { id: 'historico', icone: 'time-outline', titulo: 'Histórico Médico' },
  { id: 'notificacoes', icone: 'notifications-outline', titulo: 'Notificações', badge: 3 },
  { id: 'configuracoes', icone: 'settings-outline', titulo: 'Configurações' },
  { id: 'ajuda', icone: 'help-circle-outline', titulo: 'Ajuda' },
];

const TIPOS = { paciente: 'Paciente', medico: 'Médico', admin: 'Administrador' };

// Mostra só parte do CPF na tela (•••.456.789-••)
const cpfOculto = (cpf) =>
  cpf && cpf.length === 11
    ? `•••.${cpf.slice(3, 6)}.${cpf.slice(6, 9)}-••`
    : 'Não informado';

export default function PerfilScreen() {

  const { usuario, logout, atualizarFoto, desativarConta } = useAuth()
  const navigation = useNavigation()
  const { consulta, mensagem, carregando } = useProximaConsulta();

  const [carregandoLogout, setCarregandoLogout] = useState(false);
  const [erroLogout, setErroLogout] = useState(null);
  const [enviandoFoto, setEnviandoFoto] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  /* ---------- Dados do usuário que vêm do banco ---------- */
  const iniciais = (usuario?.nome || 'V')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase();

  const anoCadastro = usuario?.criado_em
    ? new Date(usuario.criado_em).getFullYear()
    : null;

  const textoTipo =
    `${TIPOS[usuario?.tipo] || 'Paciente'}${anoCadastro ? ` desde ${anoCadastro}` : ''}`;

  const sexoTexto = OPCOES_SEXO.find((opcao) => opcao.valor === usuario?.sexo)?.rotulo;

  const infoPessoal = [
    { id: 'email', icone: 'mail-outline', rotulo: 'E-mail', valor: usuario?.email },
    { id: 'telefone', icone: 'call-outline', rotulo: 'Telefone', valor: mascaraTelefone(usuario?.telefone) || 'Não informado' },
    { id: 'nascimento', icone: 'gift-outline', rotulo: 'Data de nascimento', valor: isoParaBr(usuario?.data_nascimento) || 'Não informado' },
    { id: 'cpf', icone: 'card-outline', rotulo: 'CPF', valor: cpfOculto(usuario?.cpf) },
    { id: 'sexo', icone: 'male-female-outline', rotulo: 'Sexo', valor: sexoTexto || 'Não informado' },
  ];

  /* ---------- Foto de perfil ---------- */
  async function escolherFoto() {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (resultado.canceled) return;

    setEnviandoFoto(true);
    const resposta = await atualizarFoto(resultado.assets[0]);
    setEnviandoFoto(false);

    if (!resposta.sucesso) {
      Alert.alert("Erro", resposta.mensagem);
    }
  }

  /* ---------- Sair e excluir conta ---------- */
  async function sairConta() {
    try {
      setErroLogout(null);
      setCarregandoLogout(true);

      await logout();
    } catch (error) {
      console.error("Erro ao sair da conta:", error);

      setErroLogout(
        error?.message || "Não foi possível sair da conta."
      );
    } finally {
      setCarregandoLogout(false);
    }
  }

  function confirmarExclusao() {
    Alert.alert(
      "Excluir conta",
      "Sua conta será desativada e você será desconectado. Deseja continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Excluir", style: "destructive", onPress: excluirConta },
      ]
    );
  }

  async function excluirConta() {
    setExcluindo(true);
    const resultado = await desativarConta();

    // Se deu certo, o logout já foi feito e esta tela sai de cena
    if (!resultado.sucesso) {
      setExcluindo(false);
      Alert.alert("Erro", resultado.mensagem);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={cores.azul} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* ---------- Cabeçalho ---------- */}
        <LinearGradient
          colors={[cores.azul, cores.azulClaro]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerTopo}>
            <View style={{ width: 40 }} />
            <Text style={styles.headerTitulo}>Meu Perfil</Text>
            <TouchableOpacity
              style={styles.botaoIconeHeader}
              activeOpacity={0.8}
              onPress={() => navigation.navigate("EditarPerfil")}
            >
              <Ionicons name="create-outline" size={20} color={cores.branco} />
            </TouchableOpacity>
          </View>

          <View style={styles.avatarAnel}>
            {usuario?.foto_perfil ? (
              <Image source={{ uri: usuario.foto_perfil }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, { alignItems: 'center', justifyContent: 'center' }]}>
                <Text style={{ fontSize: 34, fontWeight: '700', color: cores.azul }}>
                  {iniciais}
                </Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.avatarCamera}
              onPress={escolherFoto}
              disabled={enviandoFoto}
              activeOpacity={0.8}
            >
              {enviandoFoto ? (
                <ActivityIndicator size="small" color={cores.azul} />
              ) : (
                <Ionicons name="camera" size={15} color={cores.azul} />
              )}
            </TouchableOpacity>
          </View>

          <Text style={styles.nome}>{usuario?.nome || "Visitante"}</Text>

          <View style={styles.infoComplementar}>
            <Ionicons name="ribbon-outline" size={14} color={cores.branco} />
            <Text style={styles.infoComplementarTexto}>{textoTipo}</Text>
          </View>
        </LinearGradient>

        {/* ---------- Estatísticas rápidas ---------- */}
        <View style={styles.statsContainer}>
          {estatisticas.map((item, index) => (
            <React.Fragment key={item.id}>
              <View style={styles.statItem}>
                <View style={styles.statIcone}>
                  <Ionicons name={item.icone} size={18} color={cores.azul} />
                </View>
                <Text style={styles.statNumero}>{item.numero}</Text>
                <Text style={styles.statRotulo}>{item.rotulo}</Text>
              </View>
              {index < estatisticas.length - 1 && <View style={styles.statDivisor} />}
            </React.Fragment>
          ))}
        </View>

        {/* ---------- Próxima consulta ---------- */}
        <View style={styles.consultaCard}>
          <View style={styles.consultaTopo}>
            <Text style={styles.consultaTitulo}>Próxima consulta</Text>
            {consulta && (
              <View style={[styles.statusChip, consulta.fundoStatus]}>
                <View style={[styles.statusPonto, consulta.pontoStatus]} />
                <Text style={[styles.statusTexto, consulta.textoStatus]}>{consulta.rotulo}</Text>
              </View>
            )}
          </View>

          {consulta ? (<>
          <View style={styles.consultaCorpo}>
            <View style={styles.dataBloco}>
              <Text style={styles.dataDia}>{consulta.dia}</Text>
              <Text style={styles.dataMes}>{consulta.mes.toUpperCase()}</Text>
            </View>

            <View style={styles.consultaDetalhes}>
              <Text style={styles.medicoNome}>{consulta.nome_medico}</Text>
              <Text style={styles.medicoEspecialidade}>{consulta.especialidade}</Text>

              <View style={styles.consultaMeta}>
                <Ionicons name="time-outline" size={15} color={cores.azul} />
                <Text style={styles.consultaMetaTexto}>{consulta.horario}</Text>
              </View>
            </View>
          </View>

          <View style={styles.consultaAcoes}>
            <TouchableOpacity style={styles.botaoPrimario} activeOpacity={0.85}
              onPress={() => navigation.navigate('MinhasConsultas', { abrirProximas: true })}>
              <Text style={styles.botaoPrimarioTexto}>Ver detalhes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botaoSecundario} activeOpacity={0.85}
              onPress={() => navigation.navigate('MinhasConsultas', { abrirProximas: true, reagendarId: consulta.id })}>
              <Text style={styles.botaoSecundarioTexto}>Reagendar</Text>
            </TouchableOpacity>
          </View>
          </>) : carregando ? (
            <ActivityIndicator size="small" color={cores.azul} accessibilityLabel="Carregando próxima consulta" />
          ) : (
            <Text style={styles.consultaMetaTexto}>{mensagem}</Text>
          )}
        </View>

        {/* ---------- Informações pessoais ---------- */}
        <View style={styles.card}>
          <View style={styles.cardCabecalho}>
            <Text style={styles.cardTitulo}>Informações pessoais</Text>
            <TouchableOpacity onPress={() => navigation.navigate("EditarPerfil")} activeOpacity={0.7}>
              <Text style={styles.cardLink}>Editar</Text>
            </TouchableOpacity>
          </View>

          {infoPessoal.map((item, index) => (
            <View
              key={item.id}
              style={[
                styles.linhaInfo,
                index < infoPessoal.length - 1 && styles.linhaInfoBorda,
              ]}
            >
              <View style={styles.linhaIcone}>
                <Ionicons name={item.icone} size={19} color={cores.azul} />
              </View>
              <View>
                <Text style={styles.linhaRotulo}>{item.rotulo}</Text>
                <Text style={styles.linhaValor}>{item.valor}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* ---------- Dados de saúde ---------- */}
        <View style={styles.card}>
          <View style={styles.cardCabecalho}>
            <Text style={styles.cardTitulo}>Dados de saúde</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.cardLink}>Atualizar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.saudeGrade}>
            {dadosSaude.map((item) => (
              <View key={item.id} style={styles.saudeTile}>
                <View style={styles.saudeTileTopo}>
                  <Ionicons name={item.icone} size={16} color={cores.azul} />
                  <Text style={styles.saudeTileRotulo}>{item.rotulo}</Text>
                </View>
                <Text style={styles.saudeTileValor}>
                  {item.valor}
                  <Text style={styles.saudeTileUnidade}>{item.unidade}</Text>
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.alergiasLinha}>
            <Text style={styles.alergiasRotulo}>Alergias</Text>
            <View style={styles.chip}>
              <Text style={styles.chipTexto}>Penicilina</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipTexto}>Poeira</Text>
            </View>
          </View>
        </View>

        {/* ---------- Menu de opções ---------- */}
        <View style={styles.menuCard}>
          {menu.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              style={[styles.menuItem, index < menu.length - 1 && styles.menuItemBorda]}
            >
              <View style={styles.menuIcone}>
                <Ionicons name={item.icone} size={20} color={cores.azul} />
              </View>
              <Text style={styles.menuTexto}>{item.titulo}</Text>
              {item.badge ? (
                <View style={styles.menuBadge}>
                  <Text style={styles.menuBadgeTexto}>{item.badge}</Text>
                </View>
              ) : null}
              <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
            </TouchableOpacity>
          ))}
        </View>

        {
          erroLogout && (
            <Text style={styles.textoErro}>
              {erroLogout}
            </Text>
          )
        }

        {/* ---------- Sair da conta ---------- */}
        <TouchableOpacity onPress={sairConta} disabled={carregandoLogout} style={styles.botaoSair}>
          <Ionicons name="log-out-outline" size={20} color={cores.vermelho} />
          <Text style={styles.botaoSairTexto}>
            {carregandoLogout
              ? "Saindo..."
              : "Sair da Conta"}
          </Text>
        </TouchableOpacity>

        {/* ---------- Excluir conta (apenas desativa) ---------- */}
        <TouchableOpacity onPress={confirmarExclusao} disabled={excluindo} style={styles.botaoSair}>
          <Ionicons name="trash-outline" size={20} color={cores.vermelho} />
          <Text style={styles.botaoSairTexto}>
            {excluindo
              ? "Excluindo..."
              : "Excluir conta"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.versao}>Versão 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}