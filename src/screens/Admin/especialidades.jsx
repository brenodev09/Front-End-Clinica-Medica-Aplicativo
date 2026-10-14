import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  Modal,
  Pressable,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import {
  Plus,
  Search,
  X,
  MoreVertical,
  Eye,
  Pencil,
  Power,
  PowerOff,
  Stethoscope,
  HeartPulse,
  Baby,
  Brain,
  Bone,
  Sparkles,
  Flower2,
} from 'lucide-react-native';

// style.js e este arquivo devem ficar na mesma pasta (ajuste o caminho se não ficarem)
import { styles, cores, medidas } from '../../styles/Admin/especialidadaes';

/* ---------- Dados fictícios (serão trocados pelos dados reais depois) ---------- */
// "icone" é usado quando não há "imagem". Para ver o estado vazio, troque a lista por []
const ESPECIALIDADES_INICIAIS = [
  { id: '1', nome: 'Cardiologia', descricao: 'Cuida da saúde do coração e dos vasos sanguíneos.', icone: HeartPulse, imagem: null, ativa: true },
  { id: '2', nome: 'Dermatologia', descricao: 'Diagnóstico e tratamento de doenças da pele, cabelos e unhas.', icone: Sparkles, imagem: null, ativa: true },
  { id: '3', nome: 'Pediatria', descricao: 'Acompanhamento da saúde de bebês, crianças e adolescentes.', icone: Baby, imagem: null, ativa: true },
  { id: '4', nome: 'Neurologia', descricao: 'Avalia e trata doenças do cérebro, dos nervos e da medula.', icone: Brain, imagem: null, ativa: true },
  { id: '5', nome: 'Ortopedia', descricao: 'Cuidados com ossos, articulações, músculos e lesões.', icone: Bone, imagem: null, ativa: true },
  { id: '6', nome: 'Ginecologia', descricao: 'Saúde da mulher, prevenção e acompanhamento ginecológico.', icone: Flower2, imagem: null, ativa: true },
  { id: '7', nome: 'Oftalmologia', descricao: 'Saúde dos olhos, exames de vista e tratamento da visão.', icone: Eye, imagem: null, ativa: false },
  { id: '8', nome: 'Clínica Geral', descricao: '', icone: Stethoscope, imagem: null, ativa: false },
];

const OPCOES_STATUS = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'ativas', rotulo: 'Ativas' },
  { valor: 'inativas', rotulo: 'Inativas' },
];

/* ---------- Funções de apoio ---------- */
// Remove acentos e maiúsculas para a busca encontrar "clinica" em "Clínica"
const normalizar = (texto) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Quantidade de colunas conforme a largura da tela
const obterColunas = (largura) => {
  if (largura >= 900) return 4;
  if (largura >= 600) return 3;
  return 2;
};

/* ---------- Componentes reutilizáveis ---------- */
function IconeEspecialidade({ especialidade, tamanho = 44 }) {
  const [falhou, setFalhou] = useState(false);
  const Icone = especialidade.icone || Stethoscope;
  const medidasTile = { width: tamanho, height: tamanho, borderRadius: tamanho * 0.32 };

  return (
    <View
      style={[
        styles.tile,
        especialidade.ativa ? styles.tileAtivo : styles.tileInativo,
        medidasTile,
      ]}
    >
      {especialidade.imagem && !falhou ? (
        <Image
          source={{ uri: especialidade.imagem }}
          style={styles.tileImagem}
          onError={() => setFalhou(true)}
        />
      ) : (
        <Icone
          size={tamanho * 0.5}
          color={especialidade.ativa ? cores.azul : cores.textoSuave}
          strokeWidth={2}
        />
      )}
    </View>
  );
}

function StatusChip({ ativa }) {
  return (
    <View style={[styles.status, ativa ? styles.statusAtivo : styles.statusInativo]}>
      <View style={[styles.statusPonto, { backgroundColor: ativa ? cores.verde : cores.cinza }]} />
      <Text style={[styles.statusTexto, { color: ativa ? cores.verde : cores.textoSuave }]}>
        {ativa ? 'Ativa' : 'Inativa'}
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

function CartaoEspecialidade({ especialidade, largura, aoPressionar, aoAbrirMenu }) {
  return (
    <TouchableOpacity
      style={[styles.cartao, { width: largura }]}
      onPress={aoPressionar}
      activeOpacity={0.8}
    >
      <View style={styles.cartaoTopo}>
        <IconeEspecialidade especialidade={especialidade} />

        <TouchableOpacity
          style={styles.botaoMais}
          onPress={aoAbrirMenu}
          activeOpacity={0.6}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Ações para ${especialidade.nome}`}
        >
          <MoreVertical size={20} color={cores.textoSuave} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <Text style={styles.cartaoNome} numberOfLines={1}>{especialidade.nome}</Text>
      <Text style={styles.cartaoDescricao} numberOfLines={2}>
        {especialidade.descricao || 'Sem descrição.'}
      </Text>

      <View style={styles.cartaoRodape}>
        <StatusChip ativa={especialidade.ativa} />
      </View>
    </TouchableOpacity>
  );
}

function EstadoVazio({ semEspecialidades, aoCadastrar, aoLimparFiltros }) {
  const Icone = semEspecialidades ? Stethoscope : Search;

  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <Icone size={28} color={cores.azul} strokeWidth={2} />
      </View>

      <Text style={styles.vazioTitulo}>
        {semEspecialidades ? 'Nenhuma especialidade cadastrada' : 'Nenhum resultado encontrado'}
      </Text>
      <Text style={styles.vazioTexto}>
        {semEspecialidades
          ? 'Cadastre a primeira especialidade para organizar o atendimento da clínica.'
          : 'Tente buscar por outro nome ou ajuste o filtro de status.'}
      </Text>

      {semEspecialidades ? (
        <TouchableOpacity
          style={[styles.botaoNova, styles.vazioBotao]}
          onPress={aoCadastrar}
          activeOpacity={0.85}
        >
          <Plus size={18} color={cores.branco} strokeWidth={2.5} />
          <Text style={styles.botaoNovaTexto}>Nova especialidade</Text>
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

// Folha inferior com as ações da especialidade. Também mostra a confirmação antes de desativar.
function FolhaAcoes({ visivel, especialidade, confirmando, aoFechar, aoEscolher, aoConfirmarDesativacao }) {
  if (!especialidade) return null;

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
                <PowerOff size={26} color={cores.vermelho} strokeWidth={2} />
              </View>
              <Text style={styles.confirmaTitulo}>Desativar especialidade?</Text>
              <Text style={styles.confirmaTexto}>
                {especialidade.nome} ficará inativa. Você poderá reativá-la quando quiser.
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
                <IconeEspecialidade especialidade={especialidade} />
                <View style={styles.folhaTextos}>
                  <Text style={styles.folhaNome} numberOfLines={1}>{especialidade.nome}</Text>
                  <View style={styles.folhaStatus}>
                    <StatusChip ativa={especialidade.ativa} />
                  </View>
                </View>
              </View>

              <View style={styles.folhaDivisor} />

              <OpcaoAcao icone={Eye} rotulo="Visualizar detalhes" aoPressionar={() => aoEscolher('detalhes')} />
              <OpcaoAcao icone={Pencil} rotulo="Editar especialidade" aoPressionar={() => aoEscolher('editar')} />
              {especialidade.ativa ? (
                <OpcaoAcao icone={PowerOff} rotulo="Desativar especialidade" tom="perigo" aoPressionar={() => aoEscolher('alternar')} />
              ) : (
                <OpcaoAcao icone={Power} rotulo="Ativar especialidade" tom="sucesso" aoPressionar={() => aoEscolher('alternar')} />
              )}
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const SeparadorLinha = () => <View style={styles.separadorLinha} />;

/* ---------- Tela ---------- */
export default function GerenciarEspecialidades({ navigation }) {
  const { width } = useWindowDimensions();

  const [especialidades, setEspecialidades] = useState(ESPECIALIDADES_INICIAIS);

  const [busca, setBusca] = useState('');
  const [status, setStatus] = useState('todas');

  const [idMenu, setIdMenu] = useState(null);
  const [menuAberto, setMenuAberto] = useState(false);
  const [confirmando, setConfirmando] = useState(false);

  // Único ponto de navegação da tela. Quando as telas existirem,
  // basta descomentar a linha abaixo (os nomes das rotas são sugestões).
  const abrirTela = (rota, parametros) => {
    navigation.navigate(rota, parametros);
  };

  /* ---------- Grade responsiva ---------- */
  const colunas = obterColunas(width);
  const larguraCartao =
    (width - medidas.margemTela * 2 - medidas.espacoGrade * (colunas - 1)) / colunas;

  /* ---------- Dados derivados ---------- */
  const total = especialidades.length;
  const ativas = especialidades.filter((item) => item.ativa).length;
  const inativas = total - ativas;

  const listaFiltrada = useMemo(() => {
    const termo = normalizar(busca.trim());

    return especialidades.filter((item) => {
      const bateBusca = !termo || normalizar(item.nome).includes(termo);
      const bateStatus =
        status === 'todas' || (status === 'ativas' ? item.ativa : !item.ativa);

      return bateBusca && bateStatus;
    });
  }, [especialidades, busca, status]);

  const especialidadeMenu = especialidades.find((item) => item.id === idMenu) || null;

  /* ---------- Ações ---------- */
  const limparFiltros = () => {
    setBusca('');
    setStatus('todas');
  };

  // Hoje só muda a lista local. Quando houver backend, a chamada entra aqui.
  const alterarStatus = (id, ativa) => {
    setEspecialidades((anterior) =>
      anterior.map((item) => (item.id === id ? { ...item, ativa } : item))
    );
  };

  const abrirMenu = (especialidade) => {
    setIdMenu(especialidade.id);
    setConfirmando(false);
    setMenuAberto(true);
  };

  const fecharMenu = () => setMenuAberto(false);

  const escolherAcao = (acao) => {
    if (acao === 'detalhes' || acao === 'editar') {
      fecharMenu();
      abrirTela(
        acao === 'detalhes' ? 'DetalheEspecialidade' : 'EditarEspecialidade',
        { id: especialidadeMenu.id }
      );
      return;
    }

    // Desativar pede confirmação; ativar acontece direto
    if (especialidadeMenu.ativa) {
      setConfirmando(true);
    } else {
      alterarStatus(especialidadeMenu.id, true);
      fecharMenu();
    }
  };

  const confirmarDesativacao = () => {
    alterarStatus(especialidadeMenu.id, false);
    fecharMenu();
  };

  /* ---------- Parte superior da lista (cabeçalho, indicadores, busca e filtro) ---------- */
  const cabecalho = (
    <View style={styles.cabecalho}>
      <View style={styles.tituloLinha}>
        <Text style={styles.titulo}>Especialidades</Text>

        <TouchableOpacity
          style={styles.botaoNova}
          onPress={() => abrirTela('CadastrarEspecialidade')}
          activeOpacity={0.85}
        >
          <Plus size={18} color={cores.branco} strokeWidth={2.5} />
          <Text style={styles.botaoNovaTexto}>Nova especialidade</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.descricao}>
        Organize as áreas de atendimento oferecidas pela clínica.
      </Text>

      <View style={styles.indicadores}>
        <Indicador rotulo="Total" valor={total} cor={cores.azul} />
        <Indicador rotulo="Ativas" valor={ativas} cor={cores.verde} />
        <Indicador rotulo="Inativas" valor={inativas} cor={cores.cinza} />
      </View>

      <View style={styles.busca}>
        <Search size={20} color={cores.textoSuave} strokeWidth={2} />
        <TextInput
          style={styles.buscaInput}
          value={busca}
          onChangeText={setBusca}
          placeholder="Buscar pelo nome da especialidade"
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
          {listaFiltrada.length} {listaFiltrada.length === 1 ? 'especialidade' : 'especialidades'}
        </Text>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />

      <FlatList
        // a "key" recria a lista quando o número de colunas muda (ex.: girar o aparelho)
        key={colunas}
        data={listaFiltrada}
        numColumns={colunas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartaoEspecialidade
            especialidade={item}
            largura={larguraCartao}
            aoPressionar={() => abrirTela('DetalheEspecialidade', { id: item.id })}
            aoAbrirMenu={() => abrirMenu(item)}
          />
        )}
        columnWrapperStyle={styles.linhaGrade}
        ItemSeparatorComponent={SeparadorLinha}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={
          <EstadoVazio
            semEspecialidades={especialidades.length === 0}
            aoCadastrar={() => abrirTela('CadastrarEspecialidade')}
            aoLimparFiltros={limparFiltros}
          />
        }
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      <FolhaAcoes
        visivel={menuAberto}
        especialidade={especialidadeMenu}
        confirmando={confirmando}
        aoFechar={fecharMenu}
        aoEscolher={escolherAcao}
        aoConfirmarDesativacao={confirmarDesativacao}
      />
    </SafeAreaView>
  );
}