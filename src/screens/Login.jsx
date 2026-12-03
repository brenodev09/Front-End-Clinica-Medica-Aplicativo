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
import { Eye, EyeOff, AlertCircle } from 'lucide-react-native';

import styles from '../styles/login';
import { useAuth } from '../context/authContext';
import Logo from '../components/Logo';
import { cores } from '../theme';

const ICON = cores.verde;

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

function Field({
    label,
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
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#A9B6AE"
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
            }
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
            <StatusBar barStyle="light-content" backgroundColor={cores.verde} />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Topo verde com a logo */}
                <View style={[styles.header, { height: Math.max(height * 0.3, 250) }]}>
                    <Logo tamanho={112} />
                    <Text style={styles.titulo}>Bem-vindo de volta</Text>
                    <Text style={styles.subtitulo}>Entre para cuidar da sua saúde.</Text>
                </View>

                {/* Folha cinza arredondada */}
                <View style={styles.sheet}>
                  <View style={styles.sheetInner}>
                    <Field
                        label="E-mail"
                        placeholder="seu@email.com"
                        value={form.email}
                        onChangeText={(texto) => atualizar('email', texto)}
                        error={erros.email}
                        keyboardType="email-address"
                        editable={!carregando}
                    />
                    <Field
                        label="Senha"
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
                        <Text style={styles.forgotText}>Esqueci minha senha</Text>
                    </TouchableOpacity>

                    {erroGeral ? (
                        <View style={extra.formError}>
                            <AlertCircle size={18} color="#B54A4A" strokeWidth={2} />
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
                            <ActivityIndicator color={cores.creme} />
                        ) : (
                            <Text style={styles.buttonText}>Entrar</Text>
                        )}
                    </TouchableOpacity>

                {/* Rodapé */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Ainda não tem conta?
                    </Text>

                    <Pressable
                        onPress={irParaCadastro}
                        style={({ pressed }) => [
                            styles.footerButton,
                            pressed && styles.footerButtonPressed,
                        ]}
                    >
                        <Text style={styles.footerButtonText}>
                            Cadastre-se
                        </Text>
                    </Pressable>
                </View>
                  </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

/* Estilos novos (erros e carregamento). Pode mover para ../styles/login */
const extra = StyleSheet.create({
    inputRowError: {
        borderColor: '#F0C4C4',
        backgroundColor: '#FCE8E8',
    },
    fieldErrorText: {
        marginTop: 6,
        marginLeft: 4,
        fontSize: 12.5,
        color: '#B54A4A',
    },
    formError: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
        padding: 12,
        borderRadius: 14,
        backgroundColor: '#FCE8E8',
    },
    formErrorText: {
        flex: 1,
        marginLeft: 8,
        fontSize: 13,
        color: '#B54A4A',
    },
    buttonDisabled: {
        opacity: 0.7,
    },
});
