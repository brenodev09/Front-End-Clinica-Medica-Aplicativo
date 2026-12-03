import React, { useCallback, useMemo, useState } from 'react';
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
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  Plus,
  Search,
  X,
  MoreVertical,
  Power,
  PowerOff,
  Stethoscope,
  AlertCircle,
  Edit,
  Edit2Icon,
} from 'lucide-react-native';

import { api } from '../../services/api';
import { styles, cores, medidas } from '../../styles/Admin/especialidadaes';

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

// O MySQL devolve "ativo" como 0 ou 1; aqui vira true ou false
const formatarEspecialidade = (item) => ({ ...item, ativo: Boolean(item.ativo) });

// A API devolve só o caminho da imagem (/uploads/...), então juntamos com o endereço do servidor
const urlImagem = (caminho) => `${api.defaults.baseURL}${caminho}`;

/* ---------- Componentes reutilizáveis ---------- */
function IconeEspecialidade({ especialidade, tamanho = 44 }) {
  const [falhou, setFalhou] = useState(false);
  const medidasTile = { width: tamanho, height: tamanho, borderRadius: tamanho * 0.32 };

  return (
    <View
      style={[
        styles.tile,
        especialidade.ativo ? styles.tileAtivo : styles.tileInativo,
        medidasTile,
      ]}
    >
      {especialidade.imagem && !falhou ? (
        <Image
          source={{ uri: urlImagem(especialidade.imagem) }}
          style={styles.tileImagem}
          onError={() => setFalhou(true)}
        />
      ) : (
        <Stethoscope
          size={tamanho * 0.5}
          color={especialidade.ativo ? cores.marca : cores.textoSuave}
          strokeWidth={2}
        />
      )}
    </View>
  );
}

function StatusChip({ ativo }) {
  return (
    <View style={[styles.status, ativo ? styles.statusAtivo : styles.statusInativo]}>
      <View style={[styles.statusPonto, { backgroundColor: ativo ? cores.verde : cores.cinza }]} />
      <Text style={[styles.statusTexto, { color: ativo ? cores.verde : cores.textoSuave }]}>
        {ativo ? 'Ativa' : 'Inativa'}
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

function CartaoEspecialidade({ especialidade, largura, aoAbrirMenu }) {
  return (
    <View style={[styles.cartao, { width: largura }]}>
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
        <StatusChip ativo={especialidade.ativo} />
      </View>
    </View>
  );
}

function EstadoCarregando() {
  return (
    <View style={styles.vazio}>
      <ActivityIndicator size="large" color={cores.marca} />
    </View>
  );
}

function EstadoErro({ mensagem, aoTentarNovamente }) {
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <AlertCircle size={28} color={cores.marca} strokeWidth={2} />
      </View>

      <Text style={styles.vazioTitulo}>Não foi possível carregar</Text>
      <Text style={styles.vazioTexto}>{mensagem}</Text>

      <TouchableOpacity style={styles.botaoContorno} onPress={aoTentarNovamente} activeOpacity={0.8}>
        <Text style={styles.botaoContornoTexto}>Tentar novamente</Text>
      </TouchableOpacity>
    </View>
  );
}

function EstadoVazio({ semEspecialidades, aoCadastrar, aoLimparFiltros }) {
  const Icone = semEspecialidades ? Stethoscope : Search;

  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <Icone size={28} color={cores.marca} strokeWidth={2} />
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

// tom: 'padrao' (marca), 'perigo' (vermelho) ou 'sucesso' (verde)
const TONS_OPCAO = {
  padrao: { cor: cores.marca, fundo: cores.marcaFundo, texto: cores.textoForte },
  perigo: { cor: cores.vermelho, fundo: cores.vermelhoFundo, texto: cores.vermelho },
  sucesso: { cor: cores.verde, fundo: cores.verdeFundo, texto: cores.verde },
};

function OpcaoAcao({ icone: Icone, rotulo, tom = 'padrao', desabilitada, aoPressionar }) {
  const cor = TONS_OPCAO[tom];

  return (
    <TouchableOpacity
      style={styles.opcao}
      onPress={aoPressionar}
      disabled={desabilitada}
      activeOpacity={0.7}
    >
      <View style={[styles.opcaoIcone, { backgroundColor: cor.fundo }]}>
        <Icone size={20} color={cor.cor} strokeWidth={2} />
      </View>
      <Text style={[styles.opcaoTexto, { color: cor.texto }]}>{rotulo}</Text>
    </TouchableOpacity>
  );
}

// Folha inferior para ativar/desativar a especialidade. Pede confirmação antes de desativar.
function FolhaAcoes({
  visivel,
  especialidade,
  confirmando,
  salvando,
  erro,
  aoFechar,
  aoEscolherStatus,
  aoConfirmarDesativacao,
  aoEditar
}) {
  if (!especialidade) return null;

  const mensagemErro = erro ? (
    <Text style={[styles.confirmaTexto, { color: cores.vermelho }]}>{erro}</Text>
  ) : null;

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
              {mensagemErro}

              <View style={styles.confirmaBotoes}>
                <TouchableOpacity style={styles.botaoSecundario} onPress={aoFechar} activeOpacity={0.8}>
                  <Text style={styles.botaoSecundarioTexto}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.botaoPerigo}
                  onPress={aoConfirmarDesativacao}
                  disabled={salvando}
                  activeOpacity={0.85}
                >
                  {salvando ? (
                    <ActivityIndicator color={cores.branco} />
                  ) : (
                    <Text style={styles.botaoPerigoTexto}>Desativar</Text>
                  )}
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
                    <StatusChip ativo={especialidade.ativo} />
                  </View>
                </View>
              </View>

              <View style={styles.folhaDivisor} />

              {especialidade.ativo ? (

                <>
                  <OpcaoAcao
                    icone={Edit}
                    rotulo="Editar especialidade"
                    tom="padrao"
                    aoPressionar={() =>  aoEditar(especialidade)}
                  />

                  <OpcaoAcao
                    icone={PowerOff}
                    rotulo="Desativar especialidade"
                    tom="perigo"
                    aoPressionar={aoEscolherStatus}
                  />
                </>


              ) : (
                <OpcaoAcao
                  icone={Power}
                  rotulo="Ativar especialidade"
                  tom="sucesso"
                  desabilitada={salvando}
                  aoPressionar={aoEscolherStatus}
                />
              )}
              {mensagemErro}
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

  const [especialidades, setEspecialidades] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erroCarregar, setErroCarregar] = useState('');

  const [busca, setBusca] = useState('');
  const [status, setStatus] = useState('todas');

  const [idMenu, setIdMenu] = useState(null);
  const [menuAberto, setMenuAberto] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erroAcao, setErroAcao] = useState('');

  const abrirCadastro = () => navigation.navigate('CadastrarEspecialidade');
  const abrirTelaEdicao = (especialidade) => {
    fecharMenu();

    navigation.navigate('EditarEspecialidade', {
      especialidade,
      id: especialidade.id,
    });
  };
  /* ---------- Busca de dados ---------- */
  const carregarEspecialidades = useCallback(async () => {
    try {
      const { data } = await api.get('/especialidades');
      setEspecialidades(data.map(formatarEspecialidade));
      setErroCarregar('');
    } catch (error) {
      setErroCarregar(
        error.response?.data?.erro ?? 'Verifique sua conexão e tente novamente.'
      );
    } finally {
      setCarregando(false);
    }
  }, []);

  // Recarrega sempre que a tela volta a ficar visível (ex.: depois de cadastrar uma especialidade)
  useFocusEffect(
    useCallback(() => {
      carregarEspecialidades();
    }, [carregarEspecialidades])
  );

  const tentarNovamente = () => {
    setCarregando(true);
    carregarEspecialidades();
  };

  /* ---------- Grade responsiva ---------- */
  const colunas = obterColunas(width);
  const larguraCartao =
    (width - medidas.margemTela * 2 - medidas.espacoGrade * (colunas - 1)) / colunas;

  /* ---------- Dados derivados ---------- */
  const total = especialidades.length;
  const ativas = especialidades.filter((item) => item.ativo).length;
  const inativas = total - ativas;

  const listaFiltrada = useMemo(() => {
    const termo = normalizar(busca.trim());

    return especialidades.filter((item) => {
      const bateBusca = !termo || normalizar(item.nome).includes(termo);
      const bateStatus =
        status === 'todas' || (status === 'ativas' ? item.ativo : !item.ativo);

      return bateBusca && bateStatus;
    });
  }, [especialidades, busca, status]);

  const especialidadeMenu = especialidades.find((item) => item.id === idMenu) || null;

  /* ---------- Ações ---------- */
  const limparFiltros = () => {
    setBusca('');
    setStatus('todas');
  };

  const abrirMenu = (especialidade) => {
    setIdMenu(especialidade.id);
    setConfirmando(false);
    setErroAcao('');
    setMenuAberto(true);
  };

  const fecharMenu = () => setMenuAberto(false);

  // A rota PUT exige o nome, então enviamos os dados atuais junto com o novo status
  const alterarStatus = async (ativo) => {
    const { id, nome, descricao } = especialidadeMenu;

    setSalvando(true);
    setErroAcao('');

    try {
      const { data } = await api.put(`/especialidades/${id}`, { nome, descricao, ativo });

      setEspecialidades((anterior) =>
        anterior.map((item) => (item.id === id ? formatarEspecialidade(data) : item))
      );
      fecharMenu();
    } catch (error) {
      setErroAcao(
        error.response?.data?.erro ?? 'Não foi possível alterar o status. Tente novamente.'
      );
    } finally {
      setSalvando(false);
    }
  };

  // Desativar pede confirmação; ativar acontece direto
  const escolherStatus = () => {
    if (especialidadeMenu.ativo) {
      setConfirmando(true);
    } else {
      alterarStatus(true);
    }
  };

  /* ---------- Conteúdo quando a lista está vazia ---------- */
  const renderEstadoVazio = () => {
    if (carregando) return <EstadoCarregando />;

    if (erroCarregar) {
      return <EstadoErro mensagem={erroCarregar} aoTentarNovamente={tentarNovamente} />;
    }

    return (
      <EstadoVazio
        semEspecialidades={especialidades.length === 0}
        aoCadastrar={abrirCadastro}
        aoLimparFiltros={limparFiltros}
      />
    );
  };

  /* ---------- Parte superior da lista (cabeçalho, indicadores, busca e filtro) ---------- */
  const cabecalho = (
    <View style={styles.cabecalho}>
      <View style={styles.tituloLinha}>
        <Text style={styles.titulo}>Especialidades</Text>

        <TouchableOpacity style={styles.botaoNova} onPress={abrirCadastro} activeOpacity={0.85}>
          <Plus size={18} color={cores.branco} strokeWidth={2.5} />
          <Text style={styles.botaoNovaTexto}>Nova especialidade</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.descricao}>
        Organize as áreas de atendimento oferecidas pela clínica.
      </Text>

      <View style={styles.indicadores}>
        <Indicador rotulo="Total" valor={total} cor={cores.marca} />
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
          const selecionada = status === opcao.valor;
          return (
            <TouchableOpacity
              key={opcao.valor}
              style={[styles.segmento, selecionada && styles.segmentoAtivo]}
              onPress={() => setStatus(opcao.valor)}
              activeOpacity={0.8}
            >
              <Text style={[styles.segmentoTexto, selecionada && styles.segmentoTextoAtivo]}>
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
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CartaoEspecialidade
            especialidade={item}
            largura={larguraCartao}
            aoAbrirMenu={() => abrirMenu(item)}
          />
        )}
        columnWrapperStyle={styles.linhaGrade}
        ItemSeparatorComponent={SeparadorLinha}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={renderEstadoVazio}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      <FolhaAcoes
        visivel={menuAberto}
        especialidade={especialidadeMenu}
        confirmando={confirmando}
        salvando={salvando}
        erro={erroAcao}
        aoFechar={fecharMenu}
        aoEscolherStatus={escolherStatus}
        aoEditar={abrirTelaEdicao}
        aoConfirmarDesativacao={() => alterarStatus(false)}
      />
    </SafeAreaView>
  );
}