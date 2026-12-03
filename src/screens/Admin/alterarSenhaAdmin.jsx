import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react-native';

import { api } from '../../services/api';
import styles from '../../styles/Admin/editarPerfilAdmin';

const camposIniciais = { atual: '', nova: '', confirmacao: '' };

function CampoSenha({ rotulo, valor, onChangeText, autoComplete, bloqueado }) {
    const [visivel, setVisivel] = useState(false);
    const [focado, setFocado] = useState(false);
    const Icone = visivel ? EyeOff : Eye;

    return (
        <View style={styles.campo}>
            <Text style={styles.rotulo}>{rotulo}</Text>
            <View style={[styles.controle, focado && styles.foco]}>
                <Lock size={17} color={focado ? '#2563EB' : '#64748B'} />
                <TextInput
                    accessibilityLabel={rotulo}
                    style={styles.input}
                    value={valor}
                    onChangeText={onChangeText}
                    onFocus={() => setFocado(true)}
                    onBlur={() => setFocado(false)}
                    secureTextEntry={!visivel}
                    autoComplete={autoComplete}
                    autoCapitalize="none"
                    autoCorrect={false}
                    editable={!bloqueado}
                />
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={(visivel ? 'Ocultar ' : 'Mostrar ') + rotulo.toLowerCase()}
                    onPress={() => setVisivel(!visivel)}
                    style={locais.olho}
                    hitSlop={4}
                >
                    <Icone size={19} color="#475569" />
                </Pressable>
            </View>
        </View>
    );
}

export default function AlterarSenhaAdmin({ navigation }) {
    const [campos, setCampos] = useState(camposIniciais);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState(false);
    const voltar = () => navigation.goBack();

    function alterar(campo, valor) {
        setCampos((anterior) => ({ ...anterior, [campo]: valor }));
        setErro('');
    }

    async function enviar() {
        if (enviando) return;
        const { atual, nova, confirmacao } = campos;

        if (!atual) return setErro('Informe sua senha atual.');
        if (nova.length < 8) return setErro('Use pelo menos 8 caracteres na nova senha.');
        if (nova === atual) return setErro('Escolha uma senha diferente da atual.');
        if (nova !== confirmacao) return setErro('A confirmação precisa ser igual à nova senha.');

        setErro('');
        setEnviando(true);
        try {
            await api.put('/usuarios/me/senha', { senha_atual: atual, nova_senha: nova });
            setCampos(camposIniciais);
            setSucesso(true);
        } catch (error) {
            setErro(error.response?.data?.erro || 'Não foi possível alterar a senha. Tente novamente.');
        } finally {
            setEnviando(false);
        }
    }

    return (
        <SafeAreaView style={styles.tela}>
            <KeyboardAvoidingView style={styles.tela} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
                    <View style={styles.cabecalho}>
                        <Pressable
                            onPress={voltar}
                            disabled={enviando}
                            accessibilityRole="button"
                            accessibilityLabel="Voltar ao perfil"
                            style={({ pressed }) => [styles.voltar, pressed && styles.pressionado]}
                        >
                            <ArrowLeft size={22} color="#0F172A" />
                        </Pressable>
                        <Text accessibilityRole="header" style={styles.titulo}>Alterar senha</Text>
                    </View>

                    <View style={styles.identidade}>
                        <View style={styles.avatar}><ShieldCheck color="#2563EB" size={28} /></View>
                        <View style={styles.identidadeTexto}>
                            <Text style={styles.nome}>Segurança da conta</Text>
                            <Text style={locais.ajuda}>Conta de administrador</Text>
                        </View>
                    </View>

                    {sucesso ? (
                        <Text accessibilityRole="alert" style={[styles.feedback, styles.feedbackSucesso]}>
                            Senha alterada com sucesso.
                        </Text>
                    ) : (
                        <View style={styles.cartao}>
                            <CampoSenha rotulo="Senha atual" valor={campos.atual} onChangeText={(v) => alterar('atual', v)} autoComplete="current-password" bloqueado={enviando} />
                            <CampoSenha rotulo="Nova senha" valor={campos.nova} onChangeText={(v) => alterar('nova', v)} autoComplete="new-password" bloqueado={enviando} />
                            <Text style={locais.ajuda}>Use pelo menos 8 caracteres.</Text>
                            <CampoSenha rotulo="Confirmar nova senha" valor={campos.confirmacao} onChangeText={(v) => alterar('confirmacao', v)} autoComplete="new-password" bloqueado={enviando} />
                        </View>
                    )}

                    {erro ? <Text accessibilityRole="alert" style={[styles.feedback, styles.feedbackErro]}>{erro}</Text> : null}
                    <View style={styles.acoes}>
                        {!sucesso && (
                            <Pressable onPress={voltar} disabled={enviando} accessibilityRole="button" style={styles.cancelar}>
                                <Text style={styles.cancelarTexto}>Cancelar</Text>
                            </Pressable>
                        )}
                        <Pressable
                            onPress={sucesso ? voltar : enviar}
                            disabled={enviando}
                            accessibilityRole="button"
                            accessibilityState={{ disabled: enviando, busy: enviando }}
                            style={[styles.salvar, enviando && styles.salvarDesabilitado]}
                        >
                            {enviando && <ActivityIndicator size="small" color="#FFFFFF" />}
                            <Text style={styles.salvarTexto}>{sucesso ? 'Concluir' : enviando ? 'Salvando…' : 'Alterar senha'}</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const locais = StyleSheet.create({
    ajuda: { color: '#475569', fontSize: 13, lineHeight: 18 },
    olho: { minWidth: 34, minHeight: 42, alignItems: 'center', justifyContent: 'center' },
});
