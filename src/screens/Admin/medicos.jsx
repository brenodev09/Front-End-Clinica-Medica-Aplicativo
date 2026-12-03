import CarregandoBloco from '../../components/CarregandoBloco';
import React, { useCallback, useMemo, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  ScrollView,
  Modal,
  Pressable,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {
  Plus,
  Search,
  X,
  MoreVertical,
  Eye,
  Pencil,
  UserX,
  UserCheck,
  Stethoscope,
  CalendarDays
} from 'lucide-react-native';

// styles.js e este arquivo devem ficar na mesma pasta (ajuste o caminho se não ficarem)
import { styles, cores } from '../../styles/Admin/medicosAdmin';
import { api } from "../../services/api"

/* ---------- Dados da API ---------- */
// A foto vem como caminho relativo (ex.: /uploads/usuarios/x.jpg); monta a URL completa
const montarUrlFoto = (caminho) => {
  if (!caminho) return null;
  if (/^https?:\/\//i.test(caminho)) return caminho;

  const base = (api.defaults.baseURL || '').replace(/\/$/, '');
  return `${base}${caminho.startsWith('/') ? '' : '/'}${caminho}`;
};

// Converte o formato do backend para o que os componentes da tela usam
const converterMedico = (item) => ({
  id: item.id,
  usuarioId: item.usuario_id,
  nome: item.nome,
  cpf: item.cpf,
  telefone: item.telefone,
  email: item.email,
  crm: item.crm,
  uf: item.uf_crm,
  especialidadeId: item.especialidade_id,
  especialidade: item.especialidade || 'Sem especialidade',
  ativo: item.ativo === 1 || item.ativo === true || item.ativo === '1',
  foto: montarUrlFoto(item.foto_perfil ?? item.foto),
});

const TODAS = 'Todas';

const OPCOES_STATUS = [
  { valor: 'todos', rotulo: 'Todos' },
  { valor: 'ativos', rotulo: 'Ativos' },
  { valor: 'inativos', rotulo: 'Inativos' },
];

/* ---------- Funções de apoio ---------- */
// Remove acentos e maiúsculas para a busca encontrar "andre" em "André"
const normalizar = (texto) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Ignora "Dr."/"Dra." ao montar as iniciais
const obterIniciais = (nome) =>
  nome
    .replace(/^(Dr\.|Dra\.)\s*/i, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase();

/* ---------- Componentes reutilizáveis ---------- */
function AvatarMedico({ medico, tamanho = 52 }) {
  const [falhou, setFalhou] = useState(false);
  const medidas = { width: tamanho, height: tamanho, borderRadius: tamanho / 2 };

  if (medico.foto && !falhou) {
    return (
      <Image
        source={{ uri: medico.foto }}
        style={[styles.avatarImagem, medidas]}
        onError={() => setFalhou(true)}
      />
    );
  }

  return (
    <View style={[styles.avatarIniciais, medidas]}>
      <Text style={[styles.avatarTexto, { fontSize: tamanho * 0.34 }]}>
        {obterIniciais(medico.nome)}
      </Text>
    </View>
  );
}

function StatusChip({ ativo }) {
  return (
    <View style={[styles.status, ativo ? styles.statusAtivo : styles.statusInativo]}>
      <View style={[styles.statusPonto, { backgroundColor: ativo ? cores.verde : cores.cinza }]} />
      <Text style={[styles.statusTexto, { color: ativo ? cores.verde : cores.textoSuave }]}>
        {ativo ? 'Ativo' : 'Inativo'}
      </Text>
    </View>
  );
}

function Indicador({ rotulo, valor, cor }) {
  return (
    <View style={styles.indicador}>
      <View style={styles.indicadorTopo}>
        <View style={[styles.indicadorPonto, { backgroundColor: cor }]} />
        <Text style={styles.indicadorRotulo}>{rotulo}</Text>
      </View>
      <Text style={styles.indicadorValor}>{valor}</Text>
    </View>
  );
}

function FiltroChip({ rotulo, ativo, aoPressionar }) {
  return (
    <TouchableOpacity
      style={[styles.chip, ativo && styles.chipAtivo]}
      onPress={aoPressionar}
      activeOpacity={0.8}
    >
      <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>{rotulo}</Text>
    </TouchableOpacity>
  );
}

function CartaoMedico({ medico, aoPressionar, aoAbrirMenu }) {
  return (
    <TouchableOpacity style={styles.cartao} onPress={aoPressionar} activeOpacity={0.8}>
      <AvatarMedico medico={medico} />

      <View style={styles.cartaoTextos}>
        <Text style={styles.cartaoNome} numberOfLines={1}>{medico.nome}</Text>
        <Text style={styles.cartaoEspecialidade} numberOfLines={1}>{medico.especialidade}</Text>

        <View style={styles.cartaoRodape}>
          <Text style={styles.cartaoCrm}>CRM/{medico.uf} {medico.crm}</Text>
          <StatusChip ativo={medico.ativo} />
        </View>
      </View>

      <TouchableOpacity
        style={styles.botaoMais}
        onPress={aoAbrirMenu}
        activeOpacity={0.6}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={`Ações para ${medico.nome}`}
      >
        <MoreVertical size={20} color={cores.textoSuave} strokeWidth={2} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

function EstadoVazio({ semMedicos, aoCadastrar, aoLimparFiltros }) {
  const Icone = semMedicos ? Stethoscope : Search;

  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <Icone size={28} color={cores.marca} strokeWidth={2} />
      </View>

      <Text style={styles.vazioTitulo}>
        {semMedicos ? 'Nenhum médico cadastrado' : 'Nenhum resultado encontrado'}
      </Text>
      <Text style={styles.vazioTexto}>
        {semMedicos
          ? 'Cadastre o primeiro profissional para começar a montar a equipe da clínica.'
          : 'Tente buscar por outro nome ou CRM, ou ajuste os filtros.'}
      </Text>

      {semMedicos ? (
        <TouchableOpacity
          style={[styles.botaoCadastrar, styles.vazioBotao]}
          onPress={aoCadastrar}
          activeOpacity={0.85}
        >
          <Plus size={18} color={cores.branco} strokeWidth={2.5} />
          <Text style={styles.botaoCadastrarTexto}>Cadastrar médico</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.botaoContorno} onPress={aoLimparFiltros} activeOpacity={0.8}>
          <Text style={styles.botaoContornoTexto}>Limpar filtros</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// tom: 'padrao' (marca), 'perigo' (vermelho) ou 'sucesso' (verde)
const TONS_OPCAO = {
  padrao: { cor: cores.marca, fundo: cores.marcaFundo, texto: cores.textoForte },
  perigo: { cor: cores.vermelho, fundo: cores.vermelhoFundo, texto: cores.vermelho },
  sucesso: { cor: cores.verde, fundo: cores.verdeFundo, texto: cores.verde },
};

function OpcaoAcao({ icone: Icone, rotulo, tom = 'padrao', aoPressionar }) {
  const cor = TONS_OPCAO[tom];

  return (
    <TouchableOpacity style={styles.opcao} onPress={aoPressionar} activeOpacity={0.7}>
      <View style={[styles.opcaoIcone, { backgroundColor: cor.fundo }]}>
        <Icone size={20} color={cor.cor} strokeWidth={2} />
      </View>
      <Text style={[styles.opcaoTexto, { color: cor.texto }]}>{rotulo}</Text>
    </TouchableOpacity>
  );
}

// Folha inferior com as ações do médico. Também mostra a confirmação antes de desativar.
function FolhaAcoes({ visivel, medico, confirmando, salvando, aoFechar, aoEscolher, aoConfirmarDesativacao }) {
  if (!medico) return null;

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={aoFechar}
    >
      <View style={styles.fundoModal}>
        <Pressable style={styles.fundoToque} onPress={aoFechar} />

        <View style={styles.folha}>
          <View style={styles.folhaAlca} />

          {confirmando ? (
            <>
              <View style={styles.confirmaIcone}>
                <UserX size={26} color={cores.vermelho} strokeWidth={2} />
              </View>
              <Text style={styles.confirmaTitulo}>Desativar médico?</Text>
              <Text style={styles.confirmaTexto}>
                "{medico.nome}" ficará com o cadastro inativo. Você poderá reativá-lo quando quiser.
              </Text>

              <View style={styles.confirmaBotoes}>
                <TouchableOpacity
                  style={styles.botaoSecundario}
                  onPress={aoFechar}
                  disabled={salvando}
                  activeOpacity={0.8}
                >
                  <Text style={styles.botaoSecundarioTexto}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.botaoPerigo, salvando && { opacity: 0.6 }]}
                  onPress={aoConfirmarDesativacao}
                  disabled={salvando}
                  activeOpacity={0.85}
                >
                  {salvando ? (
                    <ActivityIndicator size="small" color={cores.branco} />
                  ) : (
                    <Text style={styles.botaoPerigoTexto}>Desativar</Text>
                  )}
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <View style={styles.folhaCabecalho}>
                <AvatarMedico medico={medico} tamanho={44} />
                <View style={styles.folhaTextos}>
                  <Text style={styles.folhaNome} numberOfLines={1}>{medico.nome}</Text>
                  <Text style={styles.folhaCrm}>CRM/{medico.uf} {medico.crm}</Text>
                </View>
              </View>

              <View style={styles.folhaDivisor} />

              <OpcaoAcao icone={Eye} rotulo="Visualizar perfil" aoPressionar={() => aoEscolher('perfil')} />
              <OpcaoAcao
                icone={CalendarDays}
                rotulo="Gerenciar agenda"
                aoPressionar={() => aoEscolher('agenda')}
              />
              <OpcaoAcao icone={Pencil} rotulo="Editar cadastro" aoPressionar={() => aoEscolher('editar')} />
              {medico.ativo ? (
                <OpcaoAcao icone={UserX} rotulo="Desativar médico" tom="perigo" aoPressionar={() => aoEscolher('alternar')} />
              ) : (
                <OpcaoAcao icone={UserCheck} rotulo="Ativar médico" tom="sucesso" aoPressionar={() => aoEscolher('alternar')} />
              )}
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const Separador = () => <View style={styles.separador} />;

/* ---------- Tela ---------- */
export default function GerenciarMedicos({ navigation }) {
  const [medicos, setMedicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState('');

  const [busca, setBusca] = useState('');
  const [especialidade, setEspecialidade] = useState(TODAS);
  const [status, setStatus] = useState('todos');

  const [idMenu, setIdMenu] = useState(null);
  const [menuAberto, setMenuAberto] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [alterandoStatus, setAlterandoStatus] = useState(false);

  const abrirTela = (rota, parametros) => {
    navigation.navigate(rota, parametros);
  };

  const carregarMedicos = useCallback(async () => {
    try {
      const resposta = await api.get('/medicos');
      const lista = Array.isArray(resposta.data) ? resposta.data : [];

      setMedicos(lista.map(converterMedico));
      setErro('');
    } catch (error) {
      console.error('Erro ao buscar médicos:', error.response?.data || error.message);

      setErro(
        error.response?.data?.erro ||
        'Não foi possível carregar os médicos. Verifique sua conexão e tente novamente.'
      );
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  // Recarrega sempre que a tela ganha foco (ex.: depois de cadastrar ou editar um médico)
  useFocusEffect(
    useCallback(() => {
      carregarMedicos();
    }, [carregarMedicos])
  );

  const puxarParaAtualizar = () => {
    setAtualizando(true);
    carregarMedicos();
  };

  /* ---------- Dados derivados ---------- */
  const total = medicos.length;
  const ativos = medicos.filter((medico) => medico.ativo).length;
  const inativos = total - ativos;

  const especialidades = useMemo(() => {
    const unicas = Array.from(new Set(medicos.map((medico) => medico.especialidade)));
    return [TODAS, ...unicas.sort((a, b) => a.localeCompare(b, 'pt-BR'))];
  }, [medicos]);

  const listaFiltrada = useMemo(() => {
    const termo = normalizar(busca.trim());

    return medicos.filter((medico) => {
      const bateBusca =
        !termo || normalizar(`${medico.nome} ${medico.crm} ${medico.uf}`).includes(termo);
      const bateEspecialidade = especialidade === TODAS || medico.especialidade === especialidade;
      const bateStatus =
        status === 'todos' || (status === 'ativos' ? medico.ativo : !medico.ativo);

      return bateBusca && bateEspecialidade && bateStatus;
    });
  }, [medicos, busca, especialidade, status]);

  const medicoMenu = medicos.find((medico) => medico.id === idMenu) || null;

  /* ---------- Ações ---------- */
  const limparFiltros = () => {
    setBusca('');
    setEspecialidade(TODAS);
    setStatus('todos');
  };

  // Grava no banco (PATCH /medicos/:id/status) e só então atualiza a lista local.
  // Retorna true se deu certo.
  const alterarStatus = async (id, ativo) => {
    try {
      setAlterandoStatus(true);

      await api.patch(`/medicos/${id}/status`, { ativo });

      setMedicos((anterior) =>
        anterior.map((medico) => (medico.id === id ? { ...medico, ativo } : medico))
      );

      return true;
    } catch (error) {
      console.error('Erro ao alterar status do médico:', error.response?.data || error.message);

      Alert.alert(
        'Não foi possível alterar',
        error.response?.data?.erro ||
        'Verifique a conexão com o servidor e tente novamente.'
      );

      return false;
    } finally {
      setAlterandoStatus(false);
    }
  };

  const abrirMenu = (medico) => {
    setIdMenu(medico.id);
    setConfirmando(false);
    setMenuAberto(true);
  };

  const fecharMenu = () => {
    if (alterandoStatus) return;
    setMenuAberto(false);
  };

  const escolherAcao = async (acao) => {
    if (acao === 'perfil') {
      fecharMenu();
      abrirTela('PerfilMedico', { id: medicoMenu.id });
      return;
    }

    if (acao === 'editar') {
      fecharMenu();
      abrirTela('EditarMedico', { id: medicoMenu.id, medico: medicoMenu });
      return;
    }

    if (acao === 'agenda') {
      fecharMenu();
      abrirTela('GerenciarAgendaMedico', {
        medicoId: medicoMenu.id,
        nome: medicoMenu.nome,
        especialidade: medicoMenu.especialidade,
        crm: medicoMenu.crm,
        uf: medicoMenu.uf,
        foto: medicoMenu.foto,
      });
      return;
    }

    // Desativar pede confirmação; ativar acontece direto
    if (medicoMenu.ativo) {
      setConfirmando(true);
    } else {
      const ok = await alterarStatus(medicoMenu.id, true);
      if (ok) setMenuAberto(false);
    }
  };

  const confirmarDesativacao = async () => {
    const ok = await alterarStatus(medicoMenu.id, false);
    if (ok) setMenuAberto(false);
  };

  /* ---------- Parte superior da lista (cabeçalho, indicadores, busca e filtros) ---------- */
  const cabecalho = (
    <View style={styles.cabecalho}>
      <View style={styles.tituloLinha}>
        <Text style={styles.titulo}>Médicos</Text>

        <TouchableOpacity
          style={styles.botaoCadastrar}
          onPress={() => abrirTela('CadastrarMedico')}
          activeOpacity={0.85}
        >
          <Plus size={18} color={cores.branco} strokeWidth={2.5} />
          <Text style={styles.botaoCadastrarTexto}>Cadastrar médico</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.descricao}>
        Gerencie o cadastro, a especialidade e a situação de cada profissional.
      </Text>

      <View style={styles.indicadores}>
        <Indicador rotulo="Total" valor={total} cor={cores.marca} />
        <Indicador rotulo="Ativos" valor={ativos} cor={cores.verde} />
        <Indicador rotulo="Inativos" valor={inativos} cor={cores.cinza} />
      </View>

      <View style={styles.busca}>
        <Search size={20} color={cores.textoSuave} strokeWidth={2} />
        <TextInput
          style={styles.buscaInput}
          value={busca}
          onChangeText={setBusca}
          placeholder="Buscar por nome ou CRM"
          placeholderTextColor={cores.cinza}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
        />
        {busca.length > 0 ? (
          <TouchableOpacity
            onPress={() => setBusca('')}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Limpar busca"
          >
            <X size={18} color={cores.textoSuave} strokeWidth={2} />
          </TouchableOpacity>
        ) : null}
      </View>

      <Text style={styles.filtroRotulo}>Especialidade</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
        contentContainerStyle={styles.chipsConteudo}
        keyboardShouldPersistTaps="handled"
      >
        {especialidades.map((nome) => (
          <FiltroChip
            key={nome}
            rotulo={nome}
            ativo={especialidade === nome}
            aoPressionar={() => setEspecialidade(nome)}
          />
        ))}
      </ScrollView>

      <Text style={styles.filtroRotulo}>Status</Text>
      <View style={styles.segmentos}>
        {OPCOES_STATUS.map((opcao) => {
          const ativa = status === opcao.valor;
          return (
            <TouchableOpacity
              key={opcao.valor}
              style={[styles.segmento, ativa && styles.segmentoAtivo]}
              onPress={() => setStatus(opcao.valor)}
              activeOpacity={0.8}
            >
              <Text style={[styles.segmentoTexto, ativa && styles.segmentoTextoAtivo]}>
                {opcao.rotulo}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {listaFiltrada.length > 0 ? (
        <Text style={styles.contagem}>
          {listaFiltrada.length} {listaFiltrada.length === 1 ? 'médico' : 'médicos'}
        </Text>
      ) : null}
    </View>
  );

  const conteudoVazio = carregando ? (
    <CarregandoBloco mensagem="Carregando médicos..." />
  ) : erro && medicos.length === 0 ? (
    <View style={styles.vazio}>
      <Text style={styles.vazioTitulo}>Não foi possível carregar</Text>
      <Text style={styles.vazioTexto}>{erro}</Text>

      <TouchableOpacity style={styles.botaoContorno} onPress={carregarMedicos} activeOpacity={0.8}>
        <Text style={styles.botaoContornoTexto}>Tentar novamente</Text>
      </TouchableOpacity>
    </View>
  ) : (
    <EstadoVazio
      semMedicos={medicos.length === 0}
      aoCadastrar={() => abrirTela('CadastrarMedico')}
      aoLimparFiltros={limparFiltros}
    />
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />

      <FlatList
        data={listaFiltrada}
        keyExtractor={(medico) => String(medico.id)}
        renderItem={({ item }) => (
          <CartaoMedico
            medico={item}
            aoPressionar={() => abrirTela('EditarMedico', { id: item.id, medico: item })}
            aoAbrirMenu={() => abrirMenu(item)}
          />
        )}
        ItemSeparatorComponent={Separador}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={conteudoVazio}
        refreshing={atualizando}
        onRefresh={puxarParaAtualizar}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      <FolhaAcoes
        visivel={menuAberto}
        medico={medicoMenu}
        confirmando={confirmando}
        salvando={alterandoStatus}
        aoFechar={fecharMenu}
        aoEscolher={escolherAcao}
        aoConfirmarDesativacao={confirmarDesativacao}
      />
    </SafeAreaView>
  );
}