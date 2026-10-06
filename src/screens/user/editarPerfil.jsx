import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import { styles, cores } from '../../styles/user/editarPerfil';
// import { useNavigation } from '@react-navigation/native';
import { useAuth } from "../../context/authContext"

const OPCOES_SEXO = ['Feminino', 'Masculino', 'Outro'];

/* ---------- Máscaras ---------- */
const apenasDigitos = (valor) => String(valor ?? '').replace(/\D/g, '');

const mascaraTelefone = (valor) => {
    const d = apenasDigitos(valor).slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : '';
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

const mascaraData = (valor) => {
    const d = apenasDigitos(valor).slice(0, 8);
    if (d.length <= 2) return d;
    if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
    return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
};

const mascaraCpf = (valor) => {
    const d = apenasDigitos(valor).slice(0, 11);
    if (d.length !== 11) return '';
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
};

/* ---------- Conversão de data (tela: dd/mm/aaaa | banco: aaaa-mm-dd) ---------- */
const isoParaBr = (iso) => {
    if (!iso) return '';
    const [ano, mes, dia] = String(iso).slice(0, 10).split('-');
    return ano && mes && dia ? `${dia}/${mes}/${ano}` : '';
};

const brParaIso = (br) => {
    if (!br || br.length !== 10) return '';
    const [dia, mes, ano] = br.split('/');
    return `${ano}-${mes}-${dia}`;
};

/* ---------- Validações ---------- */
const dataValida = (texto) => {
    const [dia, mes, ano] = texto.split('/').map(Number);
    if (!dia || !mes || !ano || texto.length !== 10) return false;
    const data = new Date(ano, mes - 1, dia);
    return (
        data.getFullYear() === ano &&
        data.getMonth() === mes - 1 &&
        data.getDate() === dia &&
        data <= new Date()
    );
};

const validar = (dados) => {
    const erros = {};
    if (dados.nome.trim().length < 3) erros.nome = 'Informe seu nome completo.';
    // Telefone e nascimento são opcionais, mas se preenchidos precisam ser válidos
    if (dados.telefone && apenasDigitos(dados.telefone).length < 10) {
        erros.telefone = 'Informe um telefone com DDD.';
    }
    if (dados.nascimento && !dataValida(dados.nascimento)) {
        erros.nascimento = 'Informe uma data válida (dd/mm/aaaa).';
    }
    return erros;
};

/* ---------- Campo reutilizável ---------- */
function Campo({
    rotulo,
    valor,
    onChangeText,
    erro,
    desabilitado = false,
    multilinha = false,
    ajuda,
    ...props
}) {
    const [focado, setFocado] = useState(false);

    return (
        <View style={styles.grupo}>
            <View style={styles.rotuloLinha}>
                <Text style={styles.rotulo}>{rotulo}</Text>
                {desabilitado && <Text style={styles.selo}>Não editável</Text>}
            </View>

            <TextInput
                value={valor}
                onChangeText={onChangeText}
                editable={!desabilitado}
                selectTextOnFocus={!desabilitado}
                multiline={multilinha}
                placeholderTextColor={cores.placeholder}
                onFocus={() => setFocado(true)}
                onBlur={() => setFocado(false)}
                style={[
                    styles.input,
                    multilinha && styles.inputMultilinha,
                    focado && !desabilitado && styles.inputFocado,
                    !!erro && styles.inputErro,
                    desabilitado && styles.inputDesabilitado,
                ]}
                {...props}
            />

            {erro ? (
                <Text style={styles.textoErro}>{erro}</Text>
            ) : ajuda ? (
                <Text style={styles.textoAjuda}>{ajuda}</Text>
            ) : null}
        </View>
    );
}



export default function EditarPerfil({ navigation }) {
    const { usuario, editarPerfil, buscarPerfil } = useAuth()

    const [dados, setDados] = useState({
        nome: usuario?.nome || '',
        email: usuario?.email || '',
        telefone: '',
        nascimento: '',
        cpf: '',
        sexo: '',
        endereco: '', 
    });
    const [erros, setErros] = useState({});
    const [salvando, setSalvando] = useState(false);
    const [sucesso, setSucesso] = useState(false);
    const [carregandoPerfil, setCarregandoPerfil] = useState(true);

    useEffect(() => {
        let ativo = true;

        async function carregarPerfil() {
            const resultado = await buscarPerfil();

            if (!ativo) return;

            if (resultado.sucesso) {
                const perfil = resultado.perfil;

                setDados((anterior) => ({
                    ...anterior,
                    nome: perfil.nome || '',
                    email: perfil.email || '',
                    telefone: mascaraTelefone(perfil.telefone),
                    nascimento: isoParaBr(perfil.data_nascimento),
                    cpf: mascaraCpf(perfil.cpf),
                    sexo: perfil.sexo || '',
                }));
            } else {
                setErros({ geral: resultado.mensagem });
            }

            setCarregandoPerfil(false);
        }

        carregarPerfil();

        return () => {
            ativo = false;
        };
    }, []);

    const atualizar = (campo, valor) => {
        setDados((anterior) => ({ ...anterior, [campo]: valor }));
        if (erros[campo]) setErros((anterior) => ({ ...anterior, [campo]: undefined }));
        if (sucesso) setSucesso(false);
    };

     async function salvarAlteracoes() {

        const novosErros = validar(dados);
        setErros(novosErros);
        if (Object.keys(novosErros).length > 0) {
            return;
        }

        try {
            setSalvando(true);

            const resultado = await editarPerfil({
                nome: dados.nome.trim(),
                email: dados.email,
                telefone: apenasDigitos(dados.telefone),
                data_nascimento: brParaIso(dados.nascimento),
                sexo: dados.sexo,
            });

            if (!resultado.sucesso) {
                Alert.alert(
                    "Erro",
                    resultado.mensagem
                );
                return;
            }

            setSucesso(true);
            Alert.alert(
                "Sucesso",
                "Perfil atualizado com sucesso!"
            );

        } catch (error) {
            setErros({
                geral: "Não foi possível salvar. Tente novamente."
            });

        } finally {

            setSalvando(false);
        }
    };

    const botaoDesabilitado = salvando || carregandoPerfil;

    return (
        <SafeAreaView style={styles.safe}>
            {/* ---------- Cabeçalho ---------- */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.botaoVoltar}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                    accessibilityLabel="Voltar"
                >
                    <Text style={styles.botaoVoltarTexto}>‹</Text>
                </TouchableOpacity>

                <Text style={styles.headerTitulo}>Editar Perfil</Text>

                <View style={styles.headerEspaco} />
            </View>

            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.card}>
                        <Text style={styles.secaoTitulo}>Dados pessoais</Text>

                        <Campo
                            rotulo="Nome Completo"
                            valor={dados.nome}
                            onChangeText={(v) => atualizar('nome', v)}
                            erro={erros.nome}
                            placeholder="Seu nome completo"
                            autoCapitalize="words"
                            autoComplete="name"
                        />

                        <Campo
                            rotulo="E-mail"
                            valor={dados.email}
                            desabilitado
                            ajuda="Para alterar o e-mail, fale com a recepção da clínica."
                        />

                        <Campo
                            rotulo="Telefone"
                            valor={dados.telefone}
                            onChangeText={(v) => atualizar('telefone', mascaraTelefone(v))}
                            erro={erros.telefone}
                            placeholder="(00) 00000-0000"
                            keyboardType="phone-pad"
                            maxLength={15}
                        />

                        <Campo
                            rotulo="Data de Nascimento"
                            valor={dados.nascimento}
                            onChangeText={(v) => atualizar('nascimento', mascaraData(v))}
                            erro={erros.nascimento}
                            placeholder="dd/mm/aaaa"
                            keyboardType="number-pad"
                            maxLength={10}
                        />

                        <Campo
                            rotulo="CPF"
                            valor={dados.cpf}
                            desabilitado
                            placeholder="Não informado"
                        />

                        {/* Sexo */}
                        <View style={styles.grupo}>
                            <Text style={[styles.rotulo, { marginBottom: 8 }]}>Sexo</Text>
                            <View style={styles.opcoesLinha}>
                                {OPCOES_SEXO.map((opcao, index) => {
                                    const ativa = dados.sexo === opcao;
                                    return (
                                        <TouchableOpacity
                                            key={opcao}
                                            activeOpacity={0.8}
                                            onPress={() => atualizar('sexo', opcao)}
                                            style={[
                                                styles.opcao,
                                                index === OPCOES_SEXO.length - 1 && styles.opcaoUltima,
                                                ativa && styles.opcaoAtiva,
                                            ]}
                                        >
                                            <Text style={[styles.opcaoTexto, ativa && styles.opcaoTextoAtivo]}>
                                                {opcao}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                            {erros.sexo ? <Text style={styles.textoErro}>{erros.sexo}</Text> : null}
                        </View>

                        <Campo
                            rotulo="Endereço"
                            valor={dados.endereco}
                            onChangeText={(v) => atualizar('endereco', v)}
                            erro={erros.endereco}
                            placeholder="Rua, número, bairro, cidade"
                            multilinha
                        />
                    </View>

                    {erros.geral ? (
                        <Text style={[styles.textoErro, { textAlign: 'center', marginTop: 16 }]}>
                            {erros.geral}
                        </Text>
                    ) : null}

                    {sucesso ? (
                        <View style={styles.mensagemSucesso}>
                            <Text style={styles.mensagemSucessoTexto}>Alterações salvas com sucesso</Text>
                        </View>
                    ) : null}

                    {/* ---------- Ações ---------- */}
                    <TouchableOpacity
                        style={[styles.botaoSalvar, botaoDesabilitado && styles.botaoSalvarDesabilitado]}
                        onPress={salvarAlteracoes}
                        disabled={botaoDesabilitado}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.botaoSalvarTexto}>
                            {salvando ? 'Salvando...' : 'Salvar Alterações'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.botaoCancelar}
                        onPress={() => navigation.goBack()}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}