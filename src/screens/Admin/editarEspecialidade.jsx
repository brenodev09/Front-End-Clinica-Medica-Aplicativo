import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    Image,
    TextInput,
    ScrollView,
    Switch,
    TouchableOpacity,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    ActivityIndicator,
} from 'react-native';
import { ArrowLeft, Check, ImagePlus, Stethoscope, Trash2 } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';

import { api } from '../../services/api';
import { styles, cores } from '../../styles/Admin/cadastrarEspecialidade';

const LIMITE_DESCRICAO = 200;

/* ---------- Helpers ---------- */
function validar({ nome }) {
    const erros = {};
    const nomeLimpo = nome.trim();

    if (!nomeLimpo) {
        erros.nome = 'Informe o nome da especialidade.';
    } else if (nomeLimpo.length < 3) {
        erros.nome = 'O nome deve ter pelo menos 3 letras.';
    }

    return erros;
}

function converterAtivo(valor) {
    if (typeof valor === 'boolean') return valor;
    if (typeof valor === 'number') return valor === 1;
    if (typeof valor === 'string') {
        return ['1', 'true', 'ativo', 'sim'].includes(valor.toLowerCase());
    }
    return true;
}

function obterUrlImagem(caminho) {
    if (!caminho || typeof caminho !== 'string') return null;
    if (/^https?:\/\//i.test(caminho)) return caminho;

    // A imagem é servida pelo backend, enquanto a baseURL do Axios pode terminar em /api.
    const baseURL = String(api?.defaults?.baseURL ?? '').replace(/\/+$/, '');
    if (!baseURL) return caminho;

    const origem = baseURL.replace(/\/api(?:\/v\d+)?$/i, '');
    return `${origem}${caminho.startsWith('/') ? '' : '/'}${caminho}`;
}

async function montarFormData({ nome, descricao, ativo, imagem }) {
    const formData = new FormData();

    formData.append('nome', nome);
    formData.append('descricao', descricao);
    formData.append('ativo', String(ativo));

    if (imagem) {
        const tipo = imagem.mimeType || 'image/jpeg';
        const extensao = tipo.split('/')[1]?.split(';')[0] || 'jpeg';
        const nomeArquivo = imagem.fileName || `especialidade.${extensao}`;

        if (Platform.OS === 'web') {
            // No navegador, o FormData precisa receber um Blob.
            const resposta = await fetch(imagem.uri);
            if (!resposta.ok) throw new Error('Não foi possível preparar a imagem selecionada.');
            formData.append('imagem', await resposta.blob(), nomeArquivo);
        } else {
            formData.append('imagem', {
                uri: imagem.uri,
                name: nomeArquivo,
                type: tipo,
            });
        }
    }

    return formData;
}

/* ---------- Campo reutilizável ---------- */
function Campo({ rotulo, obrigatorio, opcional, erro, contador, multilinha, valor, aoMudar, ...props }) {
    const [focado, setFocado] = useState(false);

    return (
        <View style={styles.grupo}>
            <View style={styles.rotuloLinha}>
                <Text style={styles.rotulo}>
                    {rotulo}
                    {obrigatorio ? <Text style={styles.asterisco}> *</Text> : null}
                </Text>
                {opcional ? <Text style={styles.selo}>Opcional</Text> : null}
            </View>

            <TextInput
                value={valor}
                onChangeText={aoMudar}
                multiline={multilinha}
                placeholderTextColor={cores.placeholder}
                onFocus={() => setFocado(true)}
                onBlur={() => setFocado(false)}
                style={[
                    styles.input,
                    multilinha && styles.inputMultilinha,
                    focado && styles.inputFocado,
                    !!erro && styles.inputErro,
                ]}
                {...props}
            />

            {erro ? <Text style={styles.textoErro}>{erro}</Text> : null}
            {!erro && contador ? <Text style={styles.contador}>{contador}</Text> : null}
        </View>
    );
}

/* ---------- Tela de edição ---------- */
export default function EditarEspecialidade({ navigation, route }) {
    const parametros = route?.params ?? {};
    const especialidadeInicial = parametros.especialidade ?? null;
    const id = parametros.id ?? especialidadeInicial?.id;

    const [nome, setNome] = useState(especialidadeInicial?.nome ?? '');
    const [descricao, setDescricao] = useState(especialidadeInicial?.descricao ?? '');
    const [imagemAtual, setImagemAtual] = useState(especialidadeInicial?.imagem ?? null);
    const [imagemNova, setImagemNova] = useState(null);
    const [ativo, setAtivo] = useState(converterAtivo(especialidadeInicial?.ativo));
    const [erros, setErros] = useState({});
    const [erroApi, setErroApi] = useState('');
    const [carregandoDados, setCarregandoDados] = useState(true);
    const [enviando, setEnviando] = useState(false);

    const voltar = () => navigation?.goBack();

    useEffect(() => {
        let montado = true;

        async function carregarEspecialidade() {
            if (id === undefined || id === null || String(id).trim() === '') {
                if (montado) {
                    setErroApi('Não foi possível identificar a especialidade que será editada. Volte à lista e tente novamente.');
                    setCarregandoDados(false);
                }
                return;
            }

            try {
                // Usa a rota de listagem já utilizada pelo painel e localiza o registro pelo ID.
                const resposta = await api.get('/especialidades');
                const lista = Array.isArray(resposta.data)
                    ? resposta.data
                    : Array.isArray(resposta.data?.especialidades)
                        ? resposta.data.especialidades
                        : [];
                const encontrada = lista.find((item) => String(item.id) === String(id));

                // Enquanto isso, os dados enviados pela tela anterior servem como fallback.
                const dados = encontrada ?? especialidadeInicial;
                if (!dados) {
                    throw new Error('Especialidade não encontrada. Volte à lista e tente novamente.');
                }

                if (montado) {
                    setNome(dados.nome ?? '');
                    setDescricao(dados.descricao ?? '');
                    setImagemAtual(dados.imagem ?? null);
                    setAtivo(converterAtivo(dados.ativo));
                    setErroApi('');
                }
            } catch (erro) {
                // Se a tela anterior enviou o objeto, permite editar com esses dados mesmo
                // quando a consulta da listagem falhar temporariamente.
                if (montado && especialidadeInicial) {
                    setNome(especialidadeInicial.nome ?? '');
                    setDescricao(especialidadeInicial.descricao ?? '');
                    setImagemAtual(especialidadeInicial.imagem ?? null);
                    setAtivo(converterAtivo(especialidadeInicial.ativo));
                } else if (montado) {
                    setErroApi(
                        erro.response?.data?.erro ??
                        erro.message ??
                        'Não foi possível carregar os dados da especialidade.'
                    );
                }
            } finally {
                if (montado) setCarregandoDados(false);
            }
        }

        carregarEspecialidade();
        return () => {
            montado = false;
        };
    }, [id]);

    const alterarNome = (texto) => {
        setNome(texto);
        if (erros.nome) setErros((anteriores) => ({ ...anteriores, nome: undefined }));
        if (erroApi) setErroApi('');
    };

    async function escolherImagem() {
        try {
            const resultado = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
            });

            if (!resultado.canceled && resultado.assets?.[0]) {
                setImagemNova(resultado.assets[0]);
                setErroApi('');
            }
        } catch (erro) {
            setErroApi('Não foi possível abrir a galeria de imagens.');
        }
    }

    async function salvarAlteracoes() {
        const novosErros = validar({ nome });
        setErros(novosErros);
        setErroApi('');

        if (Object.keys(novosErros).length > 0) return;
        if (id === undefined || id === null || String(id).trim() === '') {
            setErroApi('ID da especialidade não encontrado. Volte à lista e tente novamente.');
            return;
        }

        setEnviando(true);

        try {
            const dados = await montarFormData({
                nome: nome.trim(),
                descricao: descricao.trim(),
                ativo,
                imagem: imagemNova,
            });

            await api.put(`/especialidades/${id}`, dados, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            // A tela de listagem atualiza os dados ao voltar a receber foco.
            voltar();
        } catch (erro) {
            console.error(
                'Erro ao editar especialidade:',
                erro.response?.status,
                erro.response?.data ?? erro.message
            );

            const mensagem = erro.response?.data?.erro ??
                (erro.response
                    ? `O servidor respondeu com erro ${erro.response.status}.`
                    : erro.message === 'Network Error'
                        ? 'Não foi possível conectar ao servidor. Verifique sua conexão.'
                        : 'Não foi possível preparar ou enviar os dados. Tente novamente.');

            if (erro.response?.status === 409) {
                setErros((anteriores) => ({ ...anteriores, nome: mensagem }));
            } else {
                setErroApi(mensagem);
            }
        } finally {
            setEnviando(false);
        }
    }

    const urlImagemAtual = obterUrlImagem(imagemAtual);
    const uriPrevia = imagemNova?.uri ?? urlImagemAtual;

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />

            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Cabeçalho */}
                    <View style={styles.cabecalho}>
                        <TouchableOpacity
                            style={styles.botaoVoltar}
                            onPress={voltar}
                            activeOpacity={0.8}
                            accessibilityRole="button"
                            accessibilityLabel="Voltar"
                            disabled={enviando}
                        >
                            <ArrowLeft size={20} color={cores.texto} strokeWidth={2} />
                        </TouchableOpacity>

                        <Text style={styles.titulo}>Editar Especialidade</Text>
                        <Text style={styles.descricao}>
                            Atualize o nome, a descrição, a imagem e o status desta especialidade médica.
                        </Text>
                    </View>

                    {carregandoDados ? (
                        <View style={styles.card}>
                            <ActivityIndicator size="large" color={cores.marca} />
                            <Text style={styles.descricao}>Carregando dados da especialidade...</Text>
                        </View>
                    ) : (
                        <>
                            <View style={styles.card}>
                                <Campo
                                    rotulo="Nome da especialidade"
                                    obrigatorio
                                    valor={nome}
                                    aoMudar={alterarNome}
                                    erro={erros.nome}
                                    placeholder="Ex.: Cardiologia"
                                    maxLength={60}
                                    autoCapitalize="sentences"
                                    returnKeyType="done"
                                />

                                <Campo
                                    rotulo="Descrição"
                                    opcional
                                    multilinha
                                    valor={descricao}
                                    aoMudar={setDescricao}
                                    contador={`${descricao.length}/${LIMITE_DESCRICAO}`}
                                    placeholder="Descreva brevemente o que a especialidade trata"
                                    maxLength={LIMITE_DESCRICAO}
                                />

                                {/* Imagem atual ou nova imagem selecionada */}
                                <View style={styles.grupo}>
                                    <View style={styles.rotuloLinha}>
                                        <Text style={styles.rotulo}>Imagem</Text>
                                        <Text style={styles.selo}>Opcional</Text>
                                    </View>

                                    <View style={styles.imagemLinha}>
                                        {uriPrevia ? (
                                            <Image source={{ uri: uriPrevia }} style={styles.previa} />
                                        ) : (
                                            <View style={[styles.previa, styles.previaVazia]}>
                                                <Stethoscope size={32} color={cores.marca} strokeWidth={1.8} />
                                            </View>
                                        )}

                                        <View style={styles.imagemAcoes}>
                                            <Text style={styles.imagemDica}>
                                                {imagemNova
                                                    ? 'Nova imagem selecionada. Ela substituirá a imagem atual ao salvar.'
                                                    : imagemAtual
                                                        ? 'Imagem atual. Escolha outra somente se quiser substituí-la.'
                                                        : 'Nenhuma imagem cadastrada. Escolha uma imagem quadrada, em JPG ou PNG.'}
                                            </Text>

                                            <TouchableOpacity
                                                style={styles.botaoImagem}
                                                onPress={escolherImagem}
                                                activeOpacity={0.8}
                                                disabled={enviando}
                                            >
                                                <ImagePlus size={18} color={cores.marca} strokeWidth={2} />
                                                <Text style={styles.botaoImagemTexto}>
                                                    {imagemNova || imagemAtual ? 'Trocar imagem' : 'Escolher imagem'}
                                                </Text>
                                            </TouchableOpacity>

                                            {imagemNova ? (
                                                <TouchableOpacity
                                                    style={styles.botaoRemover}
                                                    onPress={() => setImagemNova(null)}
                                                    activeOpacity={0.7}
                                                    disabled={enviando}
                                                >
                                                    <Trash2 size={16} color={cores.vermelho} strokeWidth={2} />
                                                    <Text style={styles.botaoRemoverTexto}>Cancelar troca</Text>
                                                </TouchableOpacity>
                                            ) : null}
                                        </View>
                                    </View>
                                </View>

                                {/* Status */}
                                <View style={[styles.grupo, styles.grupoUltimo]}>
                                    <Text style={[styles.rotulo, { marginBottom: 8 }]}>Status</Text>

                                    <View style={styles.statusLinha}>
                                        <View style={styles.statusTextos}>
                                            <View
                                                style={[
                                                    styles.statusPonto,
                                                    { backgroundColor: ativo ? cores.verde : cores.cinza },
                                                ]}
                                            />
                                            <Text style={styles.statusTitulo}>{ativo ? 'Ativa' : 'Inativa'}</Text>
                                        </View>

                                        <Switch
                                            value={ativo}
                                            onValueChange={setAtivo}
                                            trackColor={{ false: cores.cinzaFundo, true: cores.marca }}
                                            thumbColor={cores.branco}
                                            ios_backgroundColor={cores.cinzaFundo}
                                            accessibilityLabel="Especialidade ativa"
                                            disabled={enviando}
                                        />
                                    </View>
                                </View>
                            </View>

                            {/* Botões */}
                            <View style={styles.botoes}>
                                {erroApi ? <Text style={styles.textoErro}>{erroApi}</Text> : null}

                                <TouchableOpacity
                                    style={[styles.botaoPrincipal, enviando && { opacity: 0.7 }]}
                                    onPress={salvarAlteracoes}
                                    disabled={enviando || carregandoDados}
                                    activeOpacity={0.85}
                                >
                                    {enviando ? (
                                        <ActivityIndicator color={cores.branco} />
                                    ) : (
                                        <Check size={20} color={cores.branco} strokeWidth={2.5} />
                                    )}
                                    <Text style={styles.botaoPrincipalTexto}>
                                        {enviando ? 'Salvando alterações...' : 'Salvar Alterações'}
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.botaoCancelar}
                                    onPress={voltar}
                                    disabled={enviando}
                                    activeOpacity={0.8}
                                >
                                    <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
                                </TouchableOpacity>
                            </View>
                        </>
                    )}
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
