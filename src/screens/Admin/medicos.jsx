
import React, { useMemo, useState } from 'react';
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
} from 'lucide-react-native';

// styles.js e este arquivo devem ficar na mesma pasta (ajuste o caminho se não ficarem)
import { styles, cores } from '../../styles/Admin/medicosAdmin';

/* ---------- Dados fictícios (serão trocados pelos dados reais depois) ---------- */
// Para ver o estado vazio "nenhum médico cadastrado", troque a lista por []
const MEDICOS_INICIAIS = [
  { id: '1', nome: 'Dr. Rafael Almeida', crm: '184532', uf: 'SP', especialidade: 'Cardiologia', ativo: true, foto: 'https://i.pravatar.cc/150?img=12' },
  { id: '2', nome: 'Dra. Helena Costa', crm: '203871', uf: 'SP', especialidade: 'Dermatologia', ativo: true, foto: 'https://i.pravatar.cc/150?img=47' },
  { id: '3', nome: 'Dr. Marcos Tavares', crm: '156420', uf: 'MG', especialidade: 'Ortopedia', ativo: true, foto: null },
  { id: '4', nome: 'Dra. Beatriz Nogueira', crm: '221095', uf: 'SP', especialidade: 'Pediatria', ativo: false, foto: 'https://i.pravatar.cc/150?img=32' },
  { id: '5', nome: 'Dr. Lucas Ferreira', crm: '178344', uf: 'RJ', especialidade: 'Neurologia', ativo: true, foto: 'https://i.pravatar.cc/150?img=15' },
  { id: '6', nome: 'Dra. Camila Ribeiro', crm: '240718', uf: 'SP', especialidade: 'Ginecologia', ativo: true, foto: null },
  { id: '7', nome: 'Dr. André Martins', crm: '139026', uf: 'SP', especialidade: 'Cardiologia', ativo: false, foto: 'https://i.pravatar.cc/150?img=33' },
];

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
        <Icone size={28} color={cores.azul} strokeWidth={2} />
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

// tom: 'padrao' (azul), 'perigo' (vermelho) ou 'sucesso' (verde)
const TONS_OPCAO = {
  padrao: { cor: cores.azul, fundo: cores.azulFundo, texto: cores.textoForte },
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
function FolhaAcoes({ visivel, medico, confirmando, aoFechar, aoEscolher, aoConfirmarDesativacao }) {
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
                {medico.nome} ficará com o cadastro inativo. Você poderá reativá-lo quando quiser.
              </Text>

              <View style={styles.confirmaBotoes}>
                <TouchableOpacity style={styles.botaoSecundario} onPress={aoFechar} activeOpacity={0.8}>
                  <Text style={styles.botaoSecundarioTexto}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.botaoPerigo} onPress={aoConfirmarDesativacao} activeOpacity={0.85}>
                  <Text style={styles.botaoPerigoTexto}>Desativar</Text>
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
  const [medicos, setMedicos] = useState(MEDICOS_INICIAIS);

  const [busca, setBusca] = useState('');
  const [especialidade, setEspecialidade] = useState(TODAS);
  const [status, setStatus] = useState('todos');

  const [idMenu, setIdMenu] = useState(null);
  const [menuAberto, setMenuAberto] = useState(false);
  const [confirmando, setConfirmando] = useState(false);

  // Único ponto de navegação da tela. Quando as telas existirem,
  // basta descomentar a linha abaixo (os nomes das rotas são sugestões).
  const abrirTela = (rota, parametros) => {
    // navigation.navigate(rota, parametros);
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

  // Hoje só muda a lista local. Quando houver backend, a chamada entra aqui.
  const alterarStatus = (id, ativo) => {
    setMedicos((anterior) =>
      anterior.map((medico) => (medico.id === id ? { ...medico, ativo } : medico))
    );
  };

  const abrirMenu = (medico) => {
    setIdMenu(medico.id);
    setConfirmando(false);
    setMenuAberto(true);
  };

  const fecharMenu = () => setMenuAberto(false);

  const escolherAcao = (acao) => {
    if (acao === 'perfil' || acao === 'editar') {
      fecharMenu();
      abrirTela(acao === 'perfil' ? 'PerfilMedico' : 'EditarMedico', { id: medicoMenu.id });
      return;
    }

    // Desativar pede confirmação; ativar acontece direto
    if (medicoMenu.ativo) {
      setConfirmando(true);
    } else {
      alterarStatus(medicoMenu.id, true);
      fecharMenu();
    }
  };

  const confirmarDesativacao = () => {
    alterarStatus(medicoMenu.id, false);
    fecharMenu();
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
        <Indicador rotulo="Total" valor={total} cor={cores.azul} />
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

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />

      <FlatList
        data={listaFiltrada}
        keyExtractor={(medico) => medico.id}
        renderItem={({ item }) => (
          <CartaoMedico
            medico={item}
            aoPressionar={() => abrirTela('PerfilMedico', { id: item.id })}
            aoAbrirMenu={() => abrirMenu(item)}
          />
        )}
        ItemSeparatorComponent={Separador}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={
          <EstadoVazio
            semMedicos={medicos.length === 0}
            aoCadastrar={() => abrirTela('CadastrarMedico')}
            aoLimparFiltros={limparFiltros}
          />
        }
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      <FolhaAcoes
        visivel={menuAberto}
        medico={medicoMenu}
        confirmando={confirmando}
        aoFechar={fecharMenu}
        aoEscolher={escolherAcao}
        aoConfirmarDesativacao={confirmarDesativacao}
      />
    </SafeAreaView>
  );
}