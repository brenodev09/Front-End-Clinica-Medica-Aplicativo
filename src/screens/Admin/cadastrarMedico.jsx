import { useEffect, useState } from 'react';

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
    ActivityIndicator,
    Platform,
} from 'react-native';

import styles from '../../styles/Admin/cadastrarMedico';
import { api } from '../../services/api';
import { montarDadosMedico } from '../../services/medicos';
import FotoPerfilMedico from '../../components/FotoPerfilMedico';

const estados = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES',
    'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR',
    'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
    'SP', 'SE', 'TO',
];

// IMPORTANTE: estes componentes ficam FORA de CadastroMedico.
// Se forem declarados dentro, o React cria um componente novo a cada
// digitação, desmonta o TextInput e ele perde o foco.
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
                placeholderTextColor="#93A399"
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

export default function CadastroMedico({ navigation }) {
    const [nome, setNome] = useState('');
    const [cpf, setCpf] = useState('');
    const [telefone, setTelefone] = useState('');
    const [email, setEmail] = useState('');
    const [crm, setCrm] = useState('');
    const [uf, setUf] = useState('');
    const [senha, setSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [fotoNova, setFotoNova] = useState(null);
    const [processandoFoto, setProcessandoFoto] = useState(false);
    const [erroEnvio, setErroEnvio] = useState('');

    // Especialidades recebidas da API
    const [dataEspecialidades, setDataEspecialidades] = useState([]);
    const [especialidadeId, setEspecialidadeId] = useState(null);
    const [especialidadeNome, setEspecialidadeNome] = useState('');

    // Estados dos modais e carregamentos
    const [modalAberto, setModalAberto] = useState(false);
    const [tipoSelecao, setTipoSelecao] = useState('');
    const [erroEspecialidades, setErroEspecialidades] = useState('');
    const [carregandoEspecialidades, setCarregandoEspecialidades] =
        useState(true);
    const [carregandoCadastro, setCarregandoCadastro] = useState(false);

    useEffect(() => {
        buscarEspecialidades();
    }, []);

    async function buscarEspecialidades() {
        try {
            setCarregandoEspecialidades(true);
            setErroEspecialidades('');

            const resposta = await api.get('/especialidades');

            // Aceita uma resposta em formato de array ou objeto.
            const lista = Array.isArray(resposta.data)
                ? resposta.data
                : resposta.data?.especialidades;

            if (!Array.isArray(lista)) {
                console.error(
                    'Formato inesperado na resposta de especialidades:',
                    resposta.data
                );

                setDataEspecialidades([]);
                setErroEspecialidades('Resposta inesperada do servidor.');
                return;
            }

            // MySQL devolve tinyint como 1/0; aceita também "1"/"true"
            const especialidadesAtivas = lista.filter(
                (item) =>
                    item.ativo === undefined ||
                    item.ativo === null ||
                    item.ativo === true ||
                    item.ativo === 1 ||
                    item.ativo === '1' ||
                    item.ativo === 'true'
            );

            setDataEspecialidades(especialidadesAtivas);
        } catch (error) {
            console.error(
                'Erro ao buscar especialidades:',
                error.response?.data || error.message
            );

            setDataEspecialidades([]);
            setErroEspecialidades(
                'Não foi possível carregar as especialidades.'
            );
        } finally {
            setCarregandoEspecialidades(false);
        }
    }

    // As opções são calculadas a cada render, então a lista do modal
    // sempre reflete o que já foi carregado da API.
    const opcoes =
        tipoSelecao === 'uf'
            ? estados.map((estado) => ({ valor: estado, label: estado }))
            : dataEspecialidades.map((item) => ({
                valor: item.id,
                label: item.nome,
            }));

    function abrirSelecao(tipo) {
        setTipoSelecao(tipo);
        setModalAberto(true);

        // Se a lista veio vazia (erro ou ainda não existia), tenta de novo
        if (tipo === 'especialidade' && dataEspecialidades.length === 0) {
            buscarEspecialidades();
        }
    }

    // Guarda o valor selecionado
    function selecionarOpcao(opcao) {
        if (tipoSelecao === 'uf') {
            setUf(opcao.valor);
        } else {
            setEspecialidadeId(opcao.valor);
            setEspecialidadeNome(opcao.label);
        }

        setModalAberto(false);
    }

    // Envia o cadastro para o backend
    async function cadastrarMedico() {
        if (carregandoCadastro || processandoFoto) return;
        setErroEnvio('');
        if (
            !nome.trim() ||
            !cpf.trim() ||
            !telefone.trim() ||
            !email.trim() ||
            !crm.trim() ||
            !uf ||
            !especialidadeId ||
            !senha
        ) {
            Alert.alert(
                'Campos obrigatórios',
                'Preencha todos os campos antes de cadastrar o médico.'
            );
            return;
        }

        if (senha.length < 8) {
            Alert.alert(
                'Senha inválida',
                'A senha deve possuir pelo menos 8 caracteres.'
            );
            return;
        }

        const dadosMedico = {
            nome: nome.trim(),
            cpf: cpf.trim(),
            telefone: telefone.trim(),
            email: email.trim().toLowerCase(),
            crm: crm.trim(),
            uf_crm: uf,
            especialidade_id: Number(especialidadeId),
            senha,
        };

        try {
            setCarregandoCadastro(true);

            await api.post('/medicos', montarDadosMedico(dadosMedico, fotoNova));

            navigation.goBack()

        } catch (error) {
            console.error(
                'Erro ao cadastrar médico:',
                error.response?.data || error.message
            );

            const mensagem =
                error.response?.data?.erro ||
                'Não foi possível cadastrar o médico. Verifique sua conexão e tente novamente.';

            if (Platform.OS === 'web') setErroEnvio(mensagem);
            else Alert.alert('Erro no cadastro', mensagem);
        } finally {
            setCarregandoCadastro(false);
        }
    }

    function cancelarCadastro() {
        Alert.alert(
            'Cancelar cadastro',
            'Deseja voltar sem cadastrar este médico?',
            [
                {
                    text: 'Continuar preenchendo',
                    style: 'cancel',
                },
                {
                    text: 'Voltar',
                    onPress: () => navigation.goBack(),
                },
            ]
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                backgroundColor="#EFF0EE"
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
                        onPress={() => navigation.goBack()}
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

                {/* Banner */}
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

                <FotoPerfilMedico
                    fotoNova={fotoNova}
                    onFotoNova={setFotoNova}
                    processando={processandoFoto}
                    onProcessando={setProcessandoFoto}
                    disabled={carregandoCadastro}
                />

                {/* Dados pessoais */}
                <View style={styles.secao}>
                    <View style={styles.tituloSecaoContainer}>
                        <View style={styles.linhaMarca} />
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
                        <View style={styles.linhaMarca} />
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
                        valor={especialidadeNome}
                        placeholder="Selecione a especialidade"
                        aoPressionar={() => abrirSelecao('especialidade')}
                    />

                </View>

                {/* Acesso à conta */}
                <View style={styles.secao}>
                    <View style={styles.tituloSecaoContainer}>
                        <View style={styles.linhaMarca} />
                        <Text style={styles.tituloSecao}>Acesso à conta</Text>
                    </View>

                    <View style={styles.campoContainer}>
                        <Text style={styles.label}>Senha inicial</Text>

                        <View style={styles.campoSenha}>
                            <TextInput
                                style={styles.inputSenha}
                                placeholder="Crie uma senha inicial"
                                placeholderTextColor="#93A399"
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

                {erroEnvio ? (
                    <Text style={styles.erroEnvio} accessibilityRole="alert">{erroEnvio}</Text>
                ) : null}

                {/* Botões */}
                <View style={styles.acoes}>
                    <TouchableOpacity
                        style={[
                            styles.botaoCadastrar,
                            (carregandoCadastro || processandoFoto) && { opacity: 0.6 },
                        ]}
                        onPress={cadastrarMedico}
                        activeOpacity={0.8}
                        disabled={carregandoCadastro || processandoFoto}
                    >
                        {carregandoCadastro ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.textoBotaoCadastrar}>
                                +  Cadastrar médico
                            </Text>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.botaoCancelar}
                        onPress={cancelarCadastro}
                        activeOpacity={0.8}
                        disabled={carregandoCadastro}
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
                            {tipoSelecao === 'especialidade' &&
                                carregandoEspecialidades && (
                                    <ActivityIndicator
                                        color="#2B5443"
                                        style={{ marginVertical: 24 }}
                                    />
                                )}

                            {tipoSelecao === 'especialidade' &&
                                !carregandoEspecialidades &&
                                opcoes.length === 0 && (
                                    <View style={{ padding: 20 }}>
                                        <Text style={styles.textoOpcao}>
                                            {erroEspecialidades ||
                                                'Nenhuma especialidade ativa cadastrada.'}
                                        </Text>

                                        <TouchableOpacity
                                            onPress={buscarEspecialidades}
                                            style={{ marginTop: 12 }}
                                        >
                                            <Text style={styles.textoMostrarSenha}>
                                                Tentar novamente
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                )}

                            {opcoes.map((opcao) => (
                                <TouchableOpacity
                                    key={String(opcao.valor)}
                                    style={styles.opcaoModal}
                                    onPress={() => selecionarOpcao(opcao)}
                                >
                                    <Text style={styles.textoOpcao}>{opcao.label}</Text>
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