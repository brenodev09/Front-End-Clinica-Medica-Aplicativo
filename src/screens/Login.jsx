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
    Mail,
    Lock,
    Eye,
    EyeOff,
    AlertCircle,
    Stethoscope,
    Plus,
} from 'lucide-react-native';

import styles from '../styles/login';
import { useAuth } from '../context/authContext';

const BLUE = '#1E6BFF';
const ICON = '#8A97AB';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Validação do formulário de login */
function validar({ email, senha }) {
    const erros = {};

    const emailLimpo = email.trim();
    if (!emailLimpo) {
        erros.email = 'Informe seu e-mail.';
    } else if (!EMAIL_REGEX.test(emailLimpo)) {
        erros.email = 'Digite um e-mail válido.';
    }

    if (!senha) {
        erros.senha = 'Informe sua senha.';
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
    editable = true,
    onSubmitEditing,
    returnKeyType,
}) {
    const EyeIcon = mostrar ? EyeOff : Eye;

    return (
        <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>{label}</Text>
            <View style={[styles.inputRow, error ? extra.inputRowError : null]}>
                <Icon size={20} color={ICON} strokeWidth={2} />
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#A9B3C2"
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secure && !mostrar}
                    keyboardType={keyboardType}
                    autoCapitalize="none"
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
            {error ? <Text style={extra.fieldErrorText}>{error}</Text> : null}
        </View>
    );
}

export default function Login({ navigation }) {
    const { height } = useWindowDimensions();
    const { login } = useAuth();

    const [form, setForm] = useState({ email: '', senha: '' });
    const [erros, setErros] = useState({});
    const [erroGeral, setErroGeral] = useState('');
    const [carregando, setCarregando] = useState(false);
    const [mostrarSenha, setMostrarSenha] = useState(false);

    function atualizar(campo, valor) {
        setForm((anterior) => ({ ...anterior, [campo]: valor }));
        if (erros[campo]) {
            setErros((anterior) => ({ ...anterior, [campo]: undefined }));
        }
        if (erroGeral) {
            setErroGeral('');
        }
    }

    async function handleLogin() {
        if (carregando) return;

        setErroGeral('');
        const novosErros = validar(form);
        setErros(novosErros);

        if (Object.keys(novosErros).length > 0) return;

        setCarregando(true);
        try {
            const resultado = await login(
                form.email.trim().toLowerCase(),
                form.senha
            );

            if (!resultado.sucesso) {
                setErroGeral(resultado.mensagem);
                return;
            }

            // Login concluído: vai para a tela inicial do usuário
            navigation.navigate('InicioUsuario');
        } catch (error) {
            console.error(error);
            setErroGeral('Ocorreu um erro inesperado. Tente novamente.');
        } finally {
            setCarregando(false);
        }
    }

    function irParaCadastro() {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('Cadastro');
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
                    <Text style={styles.title}>Bem-vindo de volta</Text>
                    <Text style={styles.subtitle}>
                        Acesse sua conta para agendar consultas e acompanhar sua saúde.
                    </Text>

                    <Field
                        label="E-mail"
                        icon={Mail}
                        placeholder="voce@email.com"
                        value={form.email}
                        onChangeText={(texto) => atualizar('email', texto)}
                        error={erros.email}
                        keyboardType="email-address"
                        editable={!carregando}
                    />
                    <Field
                        label="Senha"
                        icon={Lock}
                        placeholder="Digite sua senha"
                        value={form.senha}
                        onChangeText={(texto) => atualizar('senha', texto)}
                        error={erros.senha}
                        secure
                        mostrar={mostrarSenha}
                        onToggleMostrar={() => setMostrarSenha((v) => !v)}
                        editable={!carregando}
                        returnKeyType="done"
                        onSubmitEditing={handleLogin}
                    />

                    <TouchableOpacity style={styles.forgotButton} activeOpacity={0.7}>
                        <Text style={styles.forgotText}>Esqueceu sua senha?</Text>
                    </TouchableOpacity>

                    {erroGeral ? (
                        <View style={extra.formError}>
                            <AlertCircle size={18} color="#D93D4F" strokeWidth={2} />
                            <Text style={extra.formErrorText}>{erroGeral}</Text>
                        </View>
                    ) : null}

                    <TouchableOpacity
                        style={[styles.button, carregando ? extra.buttonDisabled : null]}
                        activeOpacity={0.85}
                        onPress={handleLogin}
                        disabled={carregando}
                    >
                        {carregando ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.buttonText}>Entrar</Text>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Rodapé */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Não possui uma conta?
                    </Text>

                    <Pressable
                        onPress={irParaCadastro}
                        style={({ pressed }) => [
                            styles.footerButton,
                            pressed && styles.footerButtonPressed,
                        ]}
                    >
                        <Text style={styles.footerButtonText}>
                            Criar conta
                        </Text>
                    </Pressable>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

/* Estilos novos (erros e carregamento). Pode mover para ../styles/login */
const extra = StyleSheet.create({
    inputRowError: {
        borderColor: '#F0A3AC',
        backgroundColor: '#FFF7F8',
    },
    fieldErrorText: {
        marginTop: 6,
        marginLeft: 4,
        fontSize: 12.5,
        color: '#D93D4F',
    },
    formError: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
        padding: 12,
        borderRadius: 14,
        backgroundColor: '#FFF1F2',
    },
    formErrorText: {
        flex: 1,
        marginLeft: 8,
        fontSize: 13,
        color: '#C2303F',
    },
    buttonDisabled: {
        opacity: 0.7,
    },
});