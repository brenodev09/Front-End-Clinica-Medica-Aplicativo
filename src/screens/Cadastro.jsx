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
import { LinearGradient } from 'expo-linear-gradient';
import {
    User,
    Mail,
    Lock,
    ShieldCheck,
    Eye,
    EyeOff,
    AlertCircle,
    Stethoscope,
    Plus,
} from 'lucide-react-native';

import styles from '../styles/cadastro.js';
import { useAuth } from '../context/authContext.jsx';

const BLUE = '#1E6BFF';
const ICON = '#8A97AB';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Validação do formulário (mesmas regras do backend, um pouco mais exigente no nome) */
function validar({ nome, email, senha, confirmar }) {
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

function DoctorIllustration() {
    return (
        <View style={styles.doctorWrapper}>
            <View style={styles.doctorHalo} />

            <View style={styles.doctorHead}>
                <View style={styles.doctorHair} />
                <View style={styles.doctorEyeLeft} />
                <View style={styles.doctorEyeRight} />
                <View style={styles.doctorSmile} />
            </View>

            <View style={styles.doctorBody}>
                <View style={styles.doctorShirt} />
                <View style={styles.doctorStethoscope}>
                    <Stethoscope size={26} color={BLUE} strokeWidth={2} />
                </View>
                <View style={styles.doctorBadge}>
                    <Plus size={14} color="#FFFFFF" strokeWidth={3} />
                </View>
            </View>
        </View>
    );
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
                    placeholderTextColor="#A9B3C2"
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secure && !mostrar}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                    autoCorrect={false}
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
    const { cadastrar } = useAuth();

    const [form, setForm] = useState({
        nome: '',
        email: '',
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
            const resultado = await cadastrar(
                form.nome.trim(),
                form.email.trim().toLowerCase(),
                form.senha
            );

            if (!resultado.sucesso) {
                setErroGeral(resultado.mensagem);
                return;
            }

            // Cadastro concluído: vai para a tela inicial (o voltar continua funcionando)
            navigation.navigate('InicioUsuario');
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
            <StatusBar barStyle="light-content" backgroundColor="#0B3FA8" />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Cabeçalho (≈35% da altura da tela) */}
                <LinearGradient
                    colors={['#0B3FA8', '#1E6BFF', '#4C9BFF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.header, { height: height * 0.35 }]}
                >
                    <View style={styles.circleLarge} />
                    <View style={styles.circleSmall} />
                    <DoctorIllustration />
                </LinearGradient>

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
                            <AlertCircle size={18} color="#D93D4F" strokeWidth={2} />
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