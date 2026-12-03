import React, { useState } from 'react';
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

import {api} from '../../services/api';
import { styles, cores } from '../../styles/Admin/cadastrarEspecialidade';

const LIMITE_DESCRICAO = 200;

/* ---------- Validação ---------- */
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

/* ---------- Monta o corpo da requisição (multipart, porque pode ter imagem) ---------- */
async function montarFormData({ nome, descricao, ativo, imagem }) {
    const formData = new FormData();

    formData.append('nome', nome);
    formData.append('descricao', descricao);
    formData.append('ativo', String(ativo));

    if (imagem) {
        const tipo = imagem.mimeType || 'image/jpeg';
        const nomeArquivo = `especialidade.${tipo.split('/')[1]}`;

        if (Platform.OS === 'web') {
            // No navegador o arquivo precisa ser enviado como Blob
            const resposta = await fetch(imagem.uri);
            formData.append('imagem', await resposta.blob(), nomeArquivo);
        } else {
            formData.append('imagem', { uri: imagem.uri, name: nomeArquivo, type: tipo });
        }
    }

    return formData;
}

/* ---------- Campo de texto reutilizável (rótulo, borda de foco e erro) ---------- */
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

/* ---------- Tela ---------- */
export default function CadastrarEspecialidade({ navigation }) {
    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [imagem, setImagem] = useState(null);
    const [ativo, setAtivo] = useState(true);
    const [erros, setErros] = useState({});
    const [erroApi, setErroApi] = useState('');
    const [enviando, setEnviando] = useState(false);

    const voltar = () => navigation?.goBack();

    const alterarNome = (texto) => {
        setNome(texto);
        if (erros.nome) setErros({});
    };

    async function escolherImagem() {
        const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (resultado.canceled) return;

        setImagem(resultado.assets[0]);
    }

    async function cadastrar() {
        const novosErros = validar({ nome });
        setErros(novosErros);
        setErroApi('');

        if (Object.keys(novosErros).length > 0) return;

        setEnviando(true);

        try {
            const dados = await montarFormData({
                nome: nome.trim(),
                descricao: descricao.trim(),
                ativo,
                imagem,
            });

            await api.post('/especialidades', dados, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            // A listagem recarrega sozinha quando ganha o foco de volta
            voltar();
        } catch (error) {
            console.error('Erro ao cadastrar:', error.response?.status, error.response?.data ?? error.message);

            const mensagem =
                error.response?.data?.erro ??
                (error.response
                    ? `O servidor respondeu com erro ${error.response.status}.`
                    : 'Não foi possível conectar ao servidor. Verifique sua conexão.');

            if (error.response?.status === 409) {
                setErros({ nome: mensagem });
            } else {
                setErroApi(mensagem);
            }
        }
    }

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
                    {/* ---------- Cabeçalho ---------- */}
                    <View style={styles.cabecalho}>
                        <TouchableOpacity
                            style={styles.botaoVoltar}
                            onPress={voltar}
                            activeOpacity={0.8}
                            accessibilityRole="button"
                            accessibilityLabel="Voltar"
                        >
                            <ArrowLeft size={20} color={cores.texto} strokeWidth={2} />
                        </TouchableOpacity>

                        <Text style={styles.titulo}>Nova Especialidade</Text>
                        <Text style={styles.descricao}>
                            Cadastre uma especialidade médica com nome, descrição e uma imagem que a represente.
                        </Text>
                    </View>

                    {/* ---------- Formulário ---------- */}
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

                        {/* Imagem com pré-visualização */}
                        <View style={styles.grupo}>
                            <View style={styles.rotuloLinha}>
                                <Text style={styles.rotulo}>Imagem</Text>
                                <Text style={styles.selo}>Opcional</Text>
                            </View>

                            <View style={styles.imagemLinha}>
                                {imagem ? (
                                    <Image source={{ uri: imagem.uri }} style={styles.previa} />
                                ) : (
                                    <View style={[styles.previa, styles.previaVazia]}>
                                        <Stethoscope size={32} color={cores.marca} strokeWidth={1.8} />
                                    </View>
                                )}

                                <View style={styles.imagemAcoes}>
                                    <Text style={styles.imagemDica}>
                                        {imagem ? 'Imagem selecionada.' : 'Escolha uma imagem quadrada, em JPG ou PNG.'}
                                    </Text>

                                    <TouchableOpacity
                                        style={styles.botaoImagem}
                                        onPress={escolherImagem}
                                        activeOpacity={0.8}
                                    >
                                        <ImagePlus size={18} color={cores.marca} strokeWidth={2} />
                                        <Text style={styles.botaoImagemTexto}>
                                            {imagem ? 'Trocar imagem' : 'Escolher imagem'}
                                        </Text>
                                    </TouchableOpacity>

                                    {imagem ? (
                                        <TouchableOpacity
                                            style={styles.botaoRemover}
                                            onPress={() => setImagem(null)}
                                            activeOpacity={0.7}
                                        >
                                            <Trash2 size={16} color={cores.vermelho} strokeWidth={2} />
                                            <Text style={styles.botaoRemoverTexto}>Remover</Text>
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
                                />
                            </View>
                        </View>
                    </View>

                    {/* ---------- Botões ---------- */}
                    <View style={styles.botoes}>
                        {erroApi ? <Text style={styles.textoErro}>{erroApi}</Text> : null}

                        <TouchableOpacity
                            style={[styles.botaoPrincipal, enviando && { opacity: 0.7 }]}
                            onPress={cadastrar}
                            disabled={enviando}
                            activeOpacity={0.85}
                        >
                            {enviando ? (
                                <ActivityIndicator color={cores.branco} />
                            ) : (
                                <Check size={20} color={cores.branco} strokeWidth={2.5} />
                            )}
                            <Text style={styles.botaoPrincipalTexto}>
                                {enviando ? 'Cadastrando...' : 'Cadastrar Especialidade'}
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
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}