import React, { useState } from 'react';
import {
    View,
    Text,
    Pressable,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    ActivityIndicator,
    Platform,
    StatusBar,
    StyleSheet,
    useWindowDimensions,
} from 'react-native';
import Logo from '../components/Logo';
import { cores } from '../theme';
import {
    User,
    Mail,
    Lock,
    ShieldCheck,
    Eye,
    EyeOff,
    AlertCircle,
    Phone,
    CreditCard,
    Calendar,
} from 'lucide-react-native';

import styles from '../styles/cadastro.js';
import { useAuth } from '../context/authContext.jsx';
import {
    OPCOES_SEXO,
    apenasDigitos,
    mascaraTelefone,
    mascaraCpf,
    mascaraData,
    brParaIso,
    dataValida,
} from '../utils/formularios';

const BRAND = cores.verde;
const ICON = cores.textoMudo;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Validação do formulário (o servidor valida de novo, inclusive o CPF completo) */
function validar({ nome, email, telefone, cpf, nascimento, sexo, senha, confirmar }) {
    const erros = {};

    const nomeLimpo = nome.trim();
    if (!nomeLimpo) {
        erros.nome = 'Informe seu nome completo.';
    } else if (nomeLimpo.length < 3 || nomeLimpo.split(/\s+/).length < 2) {
        erros.nome = 'Digite seu nome e sobrenome.';
    }

    const emailLimpo = email.trim();
    if (!emailLimpo) {
        erros.email = 'Informe seu e-mail.';
    } else if (!EMAIL_REGEX.test(emailLimpo)) {
        erros.email = 'Digite um e-mail válido.';
    }

    if (!telefone) {
        erros.telefone = 'Informe seu telefone.';
    } else if (apenasDigitos(telefone).length < 10) {
        erros.telefone = 'Digite um telefone com DDD.';
    }

    if (!cpf) {
        erros.cpf = 'Informe seu CPF.';
    } else if (apenasDigitos(cpf).length !== 11) {
        erros.cpf = 'O CPF deve ter 11 números.';
    }

    if (!nascimento) {
        erros.nascimento = 'Informe sua data de nascimento.';
    } else if (!dataValida(nascimento)) {
        erros.nascimento = 'Digite uma data válida (dd/mm/aaaa).';
    }

    if (!sexo) {
        erros.sexo = 'Selecione uma opção.';
    }

    if (!senha) {
        erros.senha = 'Crie uma senha.';
    } else if (senha.length < 8) {
        erros.senha = 'A senha deve ter no mínimo 8 caracteres.';
    }

    if (!confirmar) {
        erros.confirmar = 'Confirme sua senha.';
    } else if (confirmar !== senha) {
        erros.confirmar = 'As senhas não coincidem.';
    }

    return erros;
}

function Field({
    label,
    icon: Icon,
    placeholder,
    value,
    onChangeText,
    error,
    secure,
    mostrar,
    onToggleMostrar,
    keyboardType,
    autoCapitalize,
    maxLength,
    editable = true,
    onSubmitEditing,
    returnKeyType,
}) {
    const EyeIcon = mostrar ? EyeOff : Eye;

    return (
        <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>{label}</Text>
            <View style={[styles.inputRow, error ? styles.inputRowError : null]}>
                <Icon size={20} color={ICON} strokeWidth={2} />
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#A9B6AE"
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secure && !mostrar}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                    autoCorrect={false}
                    maxLength={maxLength}
                    editable={editable}
                    returnKeyType={returnKeyType}
                    onSubmitEditing={onSubmitEditing}
                />
                {secure ? (
                    <Pressable onPress={onToggleMostrar} hitSlop={10}>
                        <EyeIcon size={20} color={ICON} strokeWidth={2} />
                    </Pressable>
                ) : null}
            </View>
            {error ? <Text style={styles.fieldErrorText}>{error}</Text> : null}
        </View>
    );
}

export default function Cadastro({ navigation }) {
    const { height } = useWindowDimensions();
    const { cadastrar, login } = useAuth();

    const [form, setForm] = useState({
        nome: '',
        email: '',
        telefone: '',
        cpf: '',
        nascimento: '',
        sexo: '',
        senha: '',
        confirmar: '',
    });
    const [erros, setErros] = useState({});
    const [erroGeral, setErroGeral] = useState('');
    const [carregando, setCarregando] = useState(false);
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

    function atualizar(campo, valor) {
        setForm((anterior) => ({ ...anterior, [campo]: valor }));
        if (erros[campo]) {
            setErros((anterior) => ({ ...anterior, [campo]: undefined }));
        }
        if (erroGeral) {
            setErroGeral('');
        }
    }

    async function handleCadastro() {
        if (carregando) return;

        setErroGeral('');
        const novosErros = validar(form);
        setErros(novosErros);

        if (Object.keys(novosErros).length > 0) return;

        setCarregando(true);
        try {
            const resultado = await cadastrar({
                nome: form.nome.trim(),
                email: form.email.trim().toLowerCase(),
                senha: form.senha,
                telefone: apenasDigitos(form.telefone),
                cpf: apenasDigitos(form.cpf),
                data_nascimento: brParaIso(form.nascimento),
                sexo: form.sexo,
            });

            if (!resultado.sucesso) {
                setErroGeral(resultado.mensagem);
                return;
            }

            // Conta criada: entra direto no app (a tela de carregamento cobre a troca)
            const entrada = await login(form.email.trim().toLowerCase(), form.senha);
            if (!entrada.sucesso) {
                navigation.navigate('Login');
            }
        } catch (error) {
            console.error(error);
            setErroGeral('Ocorreu um erro inesperado. Tente novamente.');
        } finally {
            // Garante que o botão nunca fique travado no carregamento
            setCarregando(false);
        }
    }

    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <StatusBar barStyle="light-content" backgroundColor={cores.verde} />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Cabeçalho (≈35% da altura da tela) */}
                <View style={[styles.header, { height: Math.max(height * 0.3, 240) }]}>
                    <Logo tamanho={104} comNome />
                </View>

                {/* Card sobreposto ao cabeçalho */}
                <View style={styles.card}>
                    <Text style={styles.title}>Criar Conta</Text>
                    <Text style={styles.subtitle}>
                        Cadastre-se para agendar consultas e acompanhar sua saúde em um só lugar.
                    </Text>

                    <Field
                        label="Nome completo"
                        icon={User}
                        placeholder="Como você se chama?"
                        value={form.nome}
                        onChangeText={(texto) => atualizar('nome', texto)}
                        error={erros.nome}
                        autoCapitalize="words"
                        editable={!carregando}
                    />
                    <Field
                        label="E-mail"
                        icon={Mail}
                        placeholder="voce@email.com"
                        value={form.email}
                        onChangeText={(texto) => atualizar('email', texto)}
                        error={erros.email}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        editable={!carregando}
                    />
                    <Field
                        label="Telefone"
                        icon={Phone}
                        placeholder="(00) 00000-0000"
                        value={form.telefone}
                        onChangeText={(texto) => atualizar('telefone', mascaraTelefone(texto))}
                        error={erros.telefone}
                        keyboardType="phone-pad"
                        maxLength={15}
                        editable={!carregando}
                    />
                    <Field
                        label="CPF"
                        icon={CreditCard}
                        placeholder="000.000.000-00"
                        value={form.cpf}
                        onChangeText={(texto) => atualizar('cpf', mascaraCpf(texto))}
                        error={erros.cpf}
                        keyboardType="number-pad"
                        maxLength={14}
                        editable={!carregando}
                    />
                    <Field
                        label="Data de nascimento"
                        icon={Calendar}
                        placeholder="dd/mm/aaaa"
                        value={form.nascimento}
                        onChangeText={(texto) => atualizar('nascimento', mascaraData(texto))}
                        error={erros.nascimento}
                        keyboardType="number-pad"
                        maxLength={10}
                        editable={!carregando}
                    />

                    {/* Sexo */}
                    <View style={styles.fieldBlock}>
                        <Text style={styles.fieldLabel}>Sexo</Text>
                        <View style={extras.opcoesLinha}>
                            {OPCOES_SEXO.map((opcao) => {
                                const ativa = form.sexo === opcao.valor;
                                return (
                                    <Pressable
                                        key={opcao.valor}
                                        onPress={() => atualizar('sexo', opcao.valor)}
                                        disabled={carregando}
                                        style={[extras.opcao, ativa && extras.opcaoAtiva]}
                                    >
                                        <Text style={[extras.opcaoTexto, ativa && extras.opcaoTextoAtivo]}>
                                            {opcao.rotulo}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>
                        {erros.sexo ? <Text style={styles.fieldErrorText}>{erros.sexo}</Text> : null}
                    </View>

                    <Field
                        label="Senha"
                        icon={Lock}
                        placeholder="Mínimo de 8 caracteres"
                        value={form.senha}
                        onChangeText={(texto) => atualizar('senha', texto)}
                        error={erros.senha}
                        secure
                        mostrar={mostrarSenha}
                        onToggleMostrar={() => setMostrarSenha((v) => !v)}
                        autoCapitalize="none"
                        editable={!carregando}
                    />
                    <Field
                        label="Confirmar senha"
                        icon={ShieldCheck}
                        placeholder="Repita a senha"
                        value={form.confirmar}
                        onChangeText={(texto) => atualizar('confirmar', texto)}
                        error={erros.confirmar}
                        secure
                        mostrar={mostrarConfirmar}
                        onToggleMostrar={() => setMostrarConfirmar((v) => !v)}
                        autoCapitalize="none"
                        editable={!carregando}
                        returnKeyType="done"
                        onSubmitEditing={handleCadastro}
                    />

                    {erroGeral ? (
                        <View style={styles.formError}>
                            <AlertCircle size={18} color="#B54A4A" strokeWidth={2} />
                            <Text style={styles.formErrorText}>{erroGeral}</Text>
                        </View>
                    ) : null}

                    <TouchableOpacity
                        style={[styles.button, carregando ? styles.buttonDisabled : null]}
                        activeOpacity={0.85}
                        onPress={handleCadastro}
                        disabled={carregando}
                    >
                        {carregando ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.buttonText}>Criar conta</Text>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Rodapé */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Já possui uma conta?
                    </Text>

                    <Pressable
                        onPress={() => navigation.navigate("Login")}
                        style={styles.footerButton}
                    >
                        <Text style={styles.footerButtonText}>
                            Entrar
                        </Text>
                    </Pressable>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

/* Estilos só do seletor de sexo (o restante vem de styles/cadastro.js) */
const extras = StyleSheet.create({
    opcoesLinha: {
        flexDirection: 'row',
    },
    opcao: {
        flex: 1,
        height: 48,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: '#DCE2DD',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    opcaoAtiva: {
        borderColor: BRAND,
        backgroundColor: '#EEF4F0',
    },
    opcaoTexto: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7D73',
    },
    opcaoTextoAtivo: {
        color: BRAND,
    },
});