import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Image,
  StatusBar,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  CircleAlert,
  ArrowLeft,
  ArrowRight,
  Search,
  SearchX,
  X,
  Users,
  UserCheck,
  CalendarCheck,
} from "lucide-react-native";

import styles, { cores } from "../../styles/Admin/gerenciarPaciente";
import { listarPacientes } from "../../services/pacientes";

const FILTROS = [
  { chave: "todos", label: "Todos" },
  { chave: "ativo", label: "Ativos" },
  { chave: "inativo", label: "Inativos" },
];

const STATUS = {
  ativo: { label: "Ativo", cor: cores.verde, fundo: cores.verdeSuave, texto: cores.verdeTexto },
  inativo: { label: "Inativo", cor: cores.cinza, fundo: cores.cinzaSuave, texto: cores.cinzaTexto },
};

const ATRASO_BUSCA_MS = 350;

/* ------------------------------------------------------------------ */
/* Funções auxiliares                                                  */
/* ------------------------------------------------------------------ */
function iniciais(nome) {
  const partes = nome.trim().split(/\s+/);
  const primeira = partes[0]?.[0] || "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return `${primeira}${ultima}`.toUpperCase();
}

function pluralizar(quantidade, singular, plural) {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`;
}

/* ------------------------------------------------------------------ */
/* Componentes reutilizáveis                                           */
/* ------------------------------------------------------------------ */
// Feedback suave ao toque: leve redução de opacidade e escala
function Pressionavel({ style, children, ...props }) {
  return (
    <Pressable style={({ pressed }) => [style, pressed && styles.pressionado]} {...props}>
      {children}
    </Pressable>
  );
}

function Indicador({ Icone, valor, rotulo }) {
  return (
    <View style={styles.indicador} accessible accessibilityLabel={`${rotulo}: ${valor}`}>
      <View style={styles.indicadorIcone}>
        <Icone size={22} color={cores.primaria} strokeWidth={2.1} />
      </View>
      <View>
        <Text style={styles.indicadorNumero}>{valor}</Text>
        <Text style={styles.indicadorRotulo}>{rotulo}</Text>
      </View>
    </View>
  );
}

/* Foto do paciente; sem foto (ou se falhar), mostra as iniciais */
function AvatarPaciente({ foto, nome }) {
  const [fotoComErro, setFotoComErro] = useState(null);

  if (!foto || foto === fotoComErro) {
    return (
      <View style={[styles.avatar, styles.avatarIniciais]}>
        <Text style={styles.avatarTexto}>{iniciais(nome)}</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: foto }}
      style={styles.avatar}
      onError={() => setFotoComErro(foto)}
      accessibilityIgnoresInvertColors
    />
  );
}

function SeloStatus({ status }) {
  const tema = STATUS[status];
  return (
    <View style={[styles.selo, { backgroundColor: tema.fundo }]}>
      <View style={[styles.seloPonto, { backgroundColor: tema.cor }]} />
      <Text style={[styles.seloTexto, { color: tema.texto }]}>{tema.label}</Text>
    </View>
  );
}

const CartaoPaciente = memo(function CartaoPaciente({ paciente, onVerPerfil }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTopo}>
        <AvatarPaciente foto={paciente.foto} nome={paciente.nome} />
        <View style={styles.cardInfo}>
          <Text style={styles.nome} numberOfLines={1}>
            {paciente.nome}
          </Text>
          <Text style={styles.email} numberOfLines={1}>
            {paciente.email}
          </Text>
        </View>
        <SeloStatus status={paciente.status} />
      </View>

      <View style={styles.cardRodape}>
        <View style={styles.consultas}>
          <CalendarCheck size={16} color={cores.textoSuave} />
          <Text style={styles.consultasTexto}>
            {pluralizar(paciente.consultas, "consulta", "consultas")}
          </Text>
        </View>

        <Pressionavel
          style={styles.botaoPerfil}
          onPress={() => onVerPerfil(paciente)}
          accessibilityRole="button"
          accessibilityLabel={`Ver perfil de ${paciente.nome}`}
        >
          <Text style={styles.botaoPerfilTexto}>Ver perfil</Text>
          <ArrowRight size={16} color={cores.primaria} strokeWidth={2.5} />
        </Pressionavel>
      </View>
    </View>
  );
});

function EstadoVazio({ comFiltros, onLimpar }) {
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <SearchX size={34} color={cores.primaria} strokeWidth={1.8} />
      </View>
      <Text style={styles.vazioTitulo}>Nenhum paciente encontrado</Text>
      <Text style={styles.vazioTexto}>
        {comFiltros
          ? "Não encontramos pacientes com essa busca ou filtro. Confira o nome, o CPF ou o e-mail digitado."
          : "Ainda não há pacientes cadastrados."}
      </Text>
      {comFiltros && (
        <Pressionavel style={styles.vazioBotao} onPress={onLimpar} accessibilityRole="button">
          <Text style={styles.vazioBotaoTexto}>Limpar busca e filtros</Text>
        </Pressionavel>
      )}
    </View>
  );
}

function Carregamento({ rotulo }) {
  return (
    <View style={styles.vazio} accessible accessibilityLabel={rotulo} accessibilityLiveRegion="polite">
      <ActivityIndicator color={cores.primaria} />
    </View>
  );
}

function EstadoErro({ erro, onTentarNovamente }) {
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <CircleAlert size={34} color={cores.primaria} strokeWidth={1.8} />
      </View>
      <Text style={styles.vazioTitulo} accessibilityRole="alert">{erro}</Text>
      <Pressionavel style={styles.vazioBotao} onPress={onTentarNovamente} accessibilityRole="button">
        <Text style={styles.vazioBotaoTexto}>Tentar novamente</Text>
      </Pressionavel>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Tela                                                                */
/* ------------------------------------------------------------------ */
export default function GerenciarPacientes({ navigation }) {
  const [busca, setBusca] = useState("");
  const [buscaAplicada, setBuscaAplicada] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const [buscaFocada, setBuscaFocada] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [requisicao, setRequisicao] = useState(null);
  const requisicaoAtiva = useRef(null);
  const termo = busca.trim();
  const aguardandoBusca = termo !== buscaAplicada;

  useEffect(() => {
    if (!aguardandoBusca) return;
    const timer = setTimeout(() => setBuscaAplicada(termo), ATRASO_BUSCA_MS);
    return () => clearTimeout(timer);
  }, [aguardandoBusca, termo]);

  const carregarPacientes = useCallback(async (pagina = 1, atualizando = false) => {
    if (requisicaoAtiva.current) {
      if (!atualizando || requisicaoAtiva.current.pagina === 1) return;
      requisicaoAtiva.current.controller.abort();
    }

    const controller = new AbortController();
    const { signal } = controller;
    requisicaoAtiva.current = { controller, pagina };
    const consulta = { busca: buscaAplicada, status: filtro };
    setRequisicao({ ...consulta, pagina, atualizando, erro: null });

    try {
      const dados = await listarPacientes({ ...consulta, pagina, signal });
      if (signal.aborted) return;

      setResultado((anterior) => {
        if (pagina === 1) return { ...dados, ...consulta };

        const pacientes = new Map(anterior.pacientes.map((paciente) => [paciente.id, paciente]));
        dados.pacientes.forEach((paciente) => pacientes.set(paciente.id, paciente));
        return { ...dados, ...consulta, pacientes: [...pacientes.values()] };
      });
      setRequisicao(null);
    } catch {
      if (signal.aborted) return;
      const erro = pagina > 1
        ? "Não foi possível carregar mais pacientes."
        : "Não foi possível carregar os pacientes.";
      setRequisicao({ ...consulta, pagina, atualizando: false, erro });
    } finally {
      if (!signal.aborted) requisicaoAtiva.current = null;
    }
  }, [buscaAplicada, filtro]);

  useFocusEffect(useCallback(() => {
    carregarPacientes();
    return () => {
      requisicaoAtiva.current?.controller.abort();
      requisicaoAtiva.current = null;
    };
  }, [carregarPacientes]));

  const dadosVisiveis = !aguardandoBusca && resultado?.busca === buscaAplicada && resultado?.status === filtro
    ? resultado
    : null;
  const requisicaoVisivel = !aguardandoBusca && requisicao?.busca === buscaAplicada && requisicao?.status === filtro
    ? requisicao
    : null;
  const lista = dadosVisiveis?.pacientes ?? [];
  const paginacao = dadosVisiveis?.paginacao;
  const erro = requisicaoVisivel?.erro;

  const carregarMais = () => {
    if (!requisicaoVisivel && paginacao && paginacao.pagina * paginacao.limite < paginacao.total) {
      carregarPacientes(paginacao.pagina + 1);
    }
  };

  const atualizar = () => {
    if (aguardandoBusca) {
      setBuscaAplicada(termo);
      return;
    }
    carregarPacientes(1, true);
  };

  const tentarNovamente = () => carregarPacientes(requisicaoVisivel.pagina);

  const limparTudo = () => {
    setBusca("");
    setBuscaAplicada("");
    setFiltro("todos");
  };

  const voltar = () => {
    if (navigation?.canGoBack?.()) navigation.goBack();
  };

  const abrirPerfil = useCallback((paciente) => {
    navigation.navigate("DetalhesPaciente", { pacienteId: paciente.id, paciente });
  }, [navigation]);

  const renderItem = useCallback(
    ({ item }) => <CartaoPaciente paciente={item} onVerPerfil={abrirPerfil} />,
    [abrirPerfil]
  );

  // Mantido como elemento (e não como componente declarado aqui dentro)
  // para o campo de busca não perder o foco a cada letra digitada.
  const cabecalhoLista = (
    <View>
      <View style={styles.indicadores}>
        <Indicador Icone={Users} valor={resultado?.indicadores.total ?? "–"} rotulo="Cadastrados" />
        <Indicador Icone={UserCheck} valor={resultado?.indicadores.ativos ?? "–"} rotulo="Ativos" />
      </View>

      <View style={[styles.buscaCampo, buscaFocada && styles.buscaCampoFocado]}>
        <Search size={19} color={buscaFocada ? cores.primaria : cores.textoSuave} />
        <TextInput
          style={styles.buscaInput}
          value={busca}
          onChangeText={setBusca}
          onSubmitEditing={() => setBuscaAplicada(termo)}
          onFocus={() => setBuscaFocada(true)}
          onBlur={() => setBuscaFocada(false)}
          placeholder="Buscar por nome, CPF ou e-mail"
          placeholderTextColor={cores.textoSuave}
          returnKeyType="search"
          maxLength={150}
          autoCorrect={false}
          autoCapitalize="none"
          accessibilityLabel="Buscar pacientes por nome, CPF ou e-mail"
        />
        {busca.length > 0 && (
          <Pressionavel
            style={styles.buscaLimpar}
            onPress={() => {
              setBusca("");
              setBuscaAplicada("");
            }}
            accessibilityRole="button"
            accessibilityLabel="Limpar busca"
            hitSlop={10}
          >
            <X size={14} color={cores.textoSecundario} />
          </Pressionavel>
        )}
      </View>

      <View style={styles.filtros} accessibilityRole="tablist">
        {FILTROS.map((f) => {
          const ativo = filtro === f.chave;
          return (
            <Pressionavel
              key={f.chave}
              style={[styles.filtro, ativo && styles.filtroAtivo]}
              onPress={() => {
                setBuscaAplicada(termo);
                setFiltro(f.chave);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: ativo }}
              accessibilityLabel={`Filtrar: ${f.label}`}
            >
              <Text style={[styles.filtroTexto, ativo && styles.filtroTextoAtivo]}>{f.label}</Text>
            </Pressionavel>
          );
        })}
      </View>

      <View style={styles.listaCabecalho}>
        <Text style={styles.listaTitulo} accessibilityRole="header">
          Pacientes cadastrados
        </Text>
        <View style={styles.listaContagem}>
          <Text style={styles.listaContagemTexto} accessibilityLiveRegion="polite">
            {paginacao ? pluralizar(paginacao.total, "resultado", "resultados") : "–"}
          </Text>
        </View>
      </View>
    </View>
  );

  let estadoLista = null;
  let rodapeLista = null;
  if (erro) {
    const estadoErro = <EstadoErro erro={erro} onTentarNovamente={tentarNovamente} />;
    if (lista.length) rodapeLista = estadoErro;
    else estadoLista = estadoErro;
  } else if (!dadosVisiveis) {
    estadoLista = <Carregamento rotulo="Carregando pacientes" />;
  } else if (!lista.length) {
    estadoLista = <EstadoVazio comFiltros={!!buscaAplicada || filtro !== "todos"} onLimpar={limparTudo} />;
  } else if (requisicaoVisivel?.pagina > 1) {
    rodapeLista = <Carregamento rotulo="Carregando mais pacientes" />;
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />

      <View style={styles.limitador}>
        <View style={styles.cabecalho}>
          <Pressionavel
            style={styles.botaoVoltar}
            onPress={voltar}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <ArrowLeft size={20} color={cores.texto} strokeWidth={2.4} />
          </Pressionavel>
          <View style={styles.cabecalhoTextos}>
            <Text style={styles.titulo} accessibilityRole="header">
              Pacientes
            </Text>
            <Text style={styles.subtitulo}>Gerencie os pacientes da clínica</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListHeaderComponent={cabecalhoLista}
        ListEmptyComponent={estadoLista}
        ListFooterComponent={rodapeLista}
        onEndReached={carregarMais}
        onEndReachedThreshold={0.4}
        refreshing={requisicaoVisivel?.atualizando ?? false}
        onRefresh={atualizar}
        ItemSeparatorComponent={() => <View style={styles.separador} />}
        contentContainerStyle={styles.listaConteudo}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
      />
    </SafeAreaView>
  );
}
