import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { styles, cores } from '../../styles/user/perfil';
import { useAuth } from "../../context/authContext"
import { useState } from 'react';
import { useNavigation } from "@react-navigation/native";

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

export default function PerfilScreen() {

  const { usuario, logout } = useAuth()
  const [carregandoLogout, setCarregandoLogout] = useState(false);
  const [erroLogout, setErroLogout] = useState(null);

  const infoPessoal = [
    { id: 'email', icone: 'mail-outline', rotulo: 'E-mail', valor: usuario?.email },
    { id: 'telefone', icone: 'call-outline', rotulo: 'Telefone', valor: '(16) 99876-5432' },
    { id: 'nascimento', icone: 'gift-outline', rotulo: 'Data de nascimento', valor: '14/03/1992' },
    { id: 'cpf', icone: 'card-outline', rotulo: 'CPF', valor: '•••.456.789-••' },
  ];




  async function sairConta() {
    try {
      setErroLogout(null);
      setCarregandoLogout(true);

      console.log("Iniciando logout...");

      await logout();

      console.log("Logout realizado com sucesso");
    } catch (error) {
      console.error("Erro ao sair da conta:", error);

      setErroLogout(
        error?.message || "Não foi possível sair da conta."
      );
    } finally {
      setCarregandoLogout(false);
    }
  }

  const navigation = useNavigation()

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
            <TouchableOpacity style={styles.botaoIconeHeader} activeOpacity={0.8}>
              <Ionicons name="create-outline" size={20} color={cores.branco} />
            </TouchableOpacity>
          </View>

          <View style={styles.avatarAnel}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/300?img=47' }}
              style={styles.avatar}
            />
            <View style={styles.avatarCamera}>
              <Ionicons name="camera" size={15} color={cores.azul} />
            </View>
          </View>

          <Text style={styles.nome}>{usuario?.nome || "Visitante"}</Text>

          <View style={styles.infoComplementar}>
            <Ionicons name="ribbon-outline" size={14} color={cores.branco} />
            <Text style={styles.infoComplementarTexto}>Paciente desde 2021</Text>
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
            <View style={styles.statusChip}>
              <View style={styles.statusPonto} />
              <Text style={styles.statusTexto}>Confirmada</Text>
            </View>
          </View>

          <View style={styles.consultaCorpo}>
            <View style={styles.dataBloco}>
              <Text style={styles.dataDia}>12</Text>
              <Text style={styles.dataMes}>OUT</Text>
            </View>

            <View style={styles.consultaDetalhes}>
              <Text style={styles.medicoNome}>Dr. Rafael Almeida</Text>
              <Text style={styles.medicoEspecialidade}>Cardiologia</Text>

              <View style={styles.consultaMeta}>
                <Ionicons name="time-outline" size={15} color={cores.azul} />
                <Text style={styles.consultaMetaTexto}>14:30</Text>
                <Ionicons name="location-outline" size={15} color={cores.azul} />
                <Text style={styles.consultaMetaTexto}>Sala 204</Text>
              </View>
            </View>
          </View>

          <View style={styles.consultaAcoes}>
            <TouchableOpacity style={styles.botaoPrimario} activeOpacity={0.85}>
              <Text style={styles.botaoPrimarioTexto}>Ver detalhes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botaoSecundario} activeOpacity={0.85}>
              <Text style={styles.botaoSecundarioTexto}>Reagendar</Text>
            </TouchableOpacity>
          </View>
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

        <Text style={styles.versao}>Versão 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}