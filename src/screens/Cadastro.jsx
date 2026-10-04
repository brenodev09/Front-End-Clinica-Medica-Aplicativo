import React from 'react';
import {
    View,
    Text,
    Pressable,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
    User,
    Mail,
    Lock,
    ShieldCheck,
    Eye,
    Stethoscope,
    Plus,
} from 'lucide-react-native';

import styles from '../styles/cadastro.js';

const BLUE = '#1E6BFF';
const ICON = '#8A97AB';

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

function Field({ label, icon: Icon, placeholder, secure, keyboardType, trailing }) {
    return (
        <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>{label}</Text>
            <View style={styles.inputRow}>
                <Icon size={20} color={ICON} strokeWidth={2} />
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#A9B3C2"
                    secureTextEntry={secure}
                    keyboardType={keyboardType}
                    autoCapitalize={keyboardType === 'email-address' || secure ? 'none' : 'words'}
                />
                {trailing ? <Eye size={20} color={ICON} strokeWidth={2} /> : null}
            </View>
        </View>
    );
}

export default function Cadastro({ navigation }) {
    const { height } = useWindowDimensions();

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
                    />
                    <Field
                        label="E-mail"
                        icon={Mail}
                        placeholder="voce@email.com"
                        keyboardType="email-address"
                    />
                    <Field
                        label="Senha"
                        icon={Lock}
                        placeholder="Crie uma senha"
                        secure
                        trailing
                    />
                    <Field
                        label="Confirmar senha"
                        icon={ShieldCheck}
                        placeholder="Repita a senha"
                        secure
                        trailing
                    />

                    <TouchableOpacity style={styles.button} activeOpacity={0.85}>
                        <Text style={styles.buttonText}>Criar conta</Text>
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