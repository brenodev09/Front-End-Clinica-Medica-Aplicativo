import React, { memo, useCallback, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Image,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  SearchX,
  X,
  Users,
  UserCheck,
  CalendarCheck,
} from "lucide-react-native";

// Ajuste o caminho conforme a pasta onde você colocar o arquivo de estilos.
import styles, { cores } from "../../styles/Admin/gerenciarPaciente";

/* ------------------------------------------------------------------ */
/* Dados fictícios (substituir pela API futuramente)                   */
/* ------------------------------------------------------------------ */
const PACIENTES_MOCK = [
  {
    id: "p01",
    nome: "Ana Beatriz Souza",
    email: "ana.souza@email.com",
    cpf: "312.458.907-21",
    status: "ativo",
    consultas: 14,
    foto: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: "p02",
    nome: "Carlos Eduardo Lima",
    email: "carlos.lima@email.com",
    cpf: "421.093.776-08",
    status: "inativo",
    consultas: 3,
    foto: null,
  },
  {
    id: "p03",
    nome: "Mariana Ferreira Alves",
    email: "mariana.alves@email.com",
    cpf: "158.332.640-50",
    status: "ativo",
    consultas: 22,
    foto: "https://randomuser.me/api/portraits/women/21.jpg",
  },
  {
    id: "p04",
    nome: "João Pedro Santana",
    email: "joao.santana@email.com",
    cpf: "094.571.283-66",
    status: "ativo",
    consultas: 8,
    foto: null,
  },
  {
    id: "p05",
    nome: "Luciana Prado Martins",
    email: "luciana.prado@email.com",
    cpf: "267.804.119-30",
    status: "ativo",
    consultas: 11,
    foto: null,
  },
  {
    id: "p06",
    nome: "Roberto Dias Carvalho",
    email: "roberto.dias@email.com",
    cpf: "533.912.468-04",
    status: "inativo",
    consultas: 5,
    foto: null,
  },
  {
    id: "p07",
    nome: "Fernanda Oliveira Costa",
    email: "fernanda.costa@email.com",
    cpf: "710.246.895-17",
    status: "ativo",
    consultas: 17,
    foto: "https://randomuser.me/api/portraits/women/33.jpg",
  },
  {
    id: "p08",
    nome: "Gustavo Henrique Pires",
    email: "gustavo.pires@email.com",
    cpf: "385.720.164-92",
    status: "ativo",
    consultas: 2,
    foto: null,
  },
  {
    id: "p09",
    nome: "Patrícia Gomes Rocha",
    email: "patricia.rocha@email.com",
    cpf: "602.158.337-45",
    status: "inativo",
    consultas: 9,
    foto: null,
  },
  {
    id: "p10",
    nome: "Marcos Vinícius Teixeira",
    email: "marcos.teixeira@email.com",
    cpf: "249.683.571-80",
    status: "ativo",
    consultas: 6,
    foto: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    id: "p11",
    nome: "Sofia Ribeiro Mendes",
    email: "sofia.mendes@email.com",
    cpf: "876.014.529-33",
    status: "ativo",
    consultas: 4,
    foto: null,
  },
  {
    id: "p12",
    nome: "Henrique Salles Barbosa",
    email: "henrique.barbosa@email.com",
    cpf: "193.467.820-71",
    status: "inativo",
    consultas: 1,
    foto: null,
  },
  {
    id: "p13",
    nome: "Débora Lacerda Nunes",
    email: "debora.nunes@email.com",
    cpf: "458.231.906-14",
    status: "ativo",
    consultas: 13,
    foto: null,
  },
];

const FILTROS = [
  { chave: "todos", label: "Todos" },
  { chave: "ativo", label: "Ativos" },
  { chave: "inativo", label: "Inativos" },
];

const STATUS = {
  ativo: { label: "Ativo", cor: cores.verde, fundo: cores.verdeSuave, texto: cores.verdeTexto },
  inativo: { label: "Inativo", cor: cores.cinza, fundo: cores.cinzaSuave, texto: cores.cinzaTexto },
};

/* ------------------------------------------------------------------ */
/* Funções auxiliares                                                  */
/* ------------------------------------------------------------------ */
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function iniciais(nome) {
  const partes = nome.trim().split(" ");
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
  const [falhou, setFalhou] = useState(false);

  if (!foto || falhou) {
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
      onError={() => setFalhou(true)}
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

function EstadoVazio({ onLimpar }) {
  return (
    <View style={styles.vazio}>
      <View style={styles.vazioIcone}>
        <SearchX size={34} color={cores.primaria} strokeWidth={1.8} />
      </View>
      <Text style={styles.vazioTitulo}>Nenhum paciente encontrado</Text>
      <Text style={styles.vazioTexto}>
        Não encontramos pacientes com essa busca ou filtro. Confira o nome, o CPF ou o e-mail
        digitado.
      </Text>
      <Pressionavel
        style={styles.vazioBotao}
        onPress={onLimpar}
        accessibilityRole="button"
        accessibilityLabel="Limpar busca e filtros"
      >
        <Text style={styles.vazioBotaoTexto}>Limpar busca e filtros</Text>
      </Pressionavel>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Tela                                                                */
/* ------------------------------------------------------------------ */
export default function GerenciarPacientes({
  navigation,
  pacientes = PACIENTES_MOCK,
  onVerPerfil,
}) {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const [buscaFocada, setBuscaFocada] = useState(false);

  const totais = useMemo(
    () => ({
      total: pacientes.length,
      ativos: pacientes.filter((p) => p.status === "ativo").length,
    }),
    [pacientes]
  );

  const lista = useMemo(() => {
    const termo = normalizar(busca.trim());
    const digitos = busca.replace(/\D/g, "");
    const buscaNumerica = /^[\d.\-\s]+$/.test(busca.trim());

    return pacientes
      .filter((p) => {
        if (filtro !== "todos" && p.status !== filtro) return false;
        if (!termo) return true;

        return (
          normalizar(p.nome).includes(termo) ||
          normalizar(p.email).includes(termo) ||
          p.cpf.includes(busca.trim()) ||
          (buscaNumerica && digitos.length > 0 && p.cpf.replace(/\D/g, "").includes(digitos))
        );
      })
      .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  }, [pacientes, busca, filtro]);

  const limparTudo = () => {
    setBusca("");
    setFiltro("todos");
  };

  const voltar = () => {
    if (navigation?.canGoBack?.()) navigation.goBack();
  };

  const abrirPerfil = useCallback((paciente) => {
    if (onVerPerfil) return onVerPerfil(paciente);
    navigation.navigate("DetalhesPaciente", { paciente });
  }, [navigation, onVerPerfil]);

  const renderItem = useCallback(
    ({ item }) => <CartaoPaciente paciente={item} onVerPerfil={abrirPerfil} />,
    [abrirPerfil]
  );

  // Mantido como elemento (e não como componente declarado aqui dentro)
  // para o campo de busca não perder o foco a cada letra digitada.
  const cabecalhoLista = (
    <View>
      <View style={styles.indicadores}>
        <Indicador Icone={Users} valor={totais.total} rotulo="Cadastrados" />
        <Indicador Icone={UserCheck} valor={totais.ativos} rotulo="Ativos" />
      </View>

      <View style={[styles.buscaCampo, buscaFocada && styles.buscaCampoFocado]}>
        <Search size={19} color={buscaFocada ? cores.primaria : cores.textoSuave} />
        <TextInput
          style={styles.buscaInput}
          value={busca}
          onChangeText={setBusca}
          onFocus={() => setBuscaFocada(true)}
          onBlur={() => setBuscaFocada(false)}
          placeholder="Buscar por nome, CPF ou e-mail"
          placeholderTextColor={cores.textoSuave}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          accessibilityLabel="Buscar pacientes por nome, CPF ou e-mail"
        />
        {busca.length > 0 && (
          <Pressionavel
            style={styles.buscaLimpar}
            onPress={() => setBusca("")}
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
              onPress={() => setFiltro(f.chave)}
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
            {pluralizar(lista.length, "resultado", "resultados")}
          </Text>
        </View>
      </View>
    </View>
  );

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
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={cabecalhoLista}
        ListEmptyComponent={<EstadoVazio onLimpar={limparTudo} />}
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