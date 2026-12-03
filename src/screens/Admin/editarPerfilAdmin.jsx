import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { ArrowLeft, IdCard, Mail, Phone, ShieldCheck, UserRound } from 'lucide-react-native';

import { useAuth } from '../../context/authContext';
import { api } from '../../services/api';
import { apenasDigitos, mascaraCpf, mascaraTelefone } from '../../utils/formularios';
import styles from '../../styles/Admin/editarPerfilAdmin';

function Campo({ rotulo, Icone, valor, onChangeText, placeholder, ...props }) {
    const [focado, setFocado] = useState(false);
    const editavel = Boolean(onChangeText);

    return (
        <View style={styles.campo}>
            <Text style={styles.rotulo}>{rotulo}</Text>
            <View style={[styles.controle, !editavel && styles.leitura, focado && styles.foco]}>
                <Icone size={18} color={focado ? '#2B5443' : '#6B7D73'} />
                {editavel ? (
                    <TextInput
                        accessibilityLabel={rotulo}
                        style={styles.input}
                        value={valor}
                        onChangeText={onChangeText}
                        onFocus={() => setFocado(true)}
                        onBlur={() => setFocado(false)}
                        placeholder={placeholder}
                        placeholderTextColor="#6B7D73"
                        {...props}
                    />
                ) : (
                    <Text style={styles.valorLeitura} selectable>{valor || 'Não informado'}</Text>
                )}
            </View>
        </View>
    );
}

export default function EditarPerfilAdmin({ navigation }) {
    const { usuario, editarPerfil } = useAuth();
    const [nome, setNome] = useState(usuario?.nome ?? '');
    const [telefone, setTelefone] = useState(() => mascaraTelefone(usuario?.telefone));
    const [fotoComErro, setFotoComErro] = useState(null);
    const [salvando, setSalvando] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const foto = usuario?.foto_perfil ?? usuario?.foto;
    const uri = foto ? api.getUri({ url: foto }) : null;
    const tituloConta = nome.trim() || 'Administrador';
    const voltar = () => navigation.goBack();
    const nomeFormatado = nome.trim();
    const telefoneSemMascara = apenasDigitos(telefone);
    const telefoneAlterado = telefoneSemMascara !== apenasDigitos(usuario?.telefone);
    const alterado = nomeFormatado !== (usuario?.nome ?? '').trim() || telefoneAlterado;
    const salvarDesabilitado = salvando || !alterado || !usuario?.id;

    function alterarCampo(setter, valor) {
        setter(valor);
        setFeedback(null);
    }

    async function salvar() {
        if (salvarDesabilitado) return;

        if (nomeFormatado.length < 3) {
            setFeedback({ erro: true, texto: 'Informe seu nome completo.' });
            return;
        }

        if (telefoneSemMascara && telefoneSemMascara.length < 10) {
            setFeedback({ erro: true, texto: 'Informe um telefone válido com DDD.' });
            return;
        }

        setFeedback(null);
        setSalvando(true);

        try {
            const resultado = await editarPerfil({
                nome: nomeFormatado,
                email: usuario.email,
                telefone: telefoneAlterado ? telefoneSemMascara : undefined,
            });

            if (!resultado.sucesso) {
                setFeedback({ erro: true, texto: resultado.mensagem });
                return;
            }

            setNome(resultado.usuario.nome);
            setTelefone(mascaraTelefone(resultado.usuario.telefone));
            setFeedback({ erro: false, texto: 'Perfil atualizado com sucesso.' });
        } finally {
            setSalvando(false);
        }
    }

    return (
        <SafeAreaView style={styles.tela}>
            <KeyboardAvoidingView style={styles.tela} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
                    <View style={styles.cabecalho}>
                        <Pressable
                            onPress={voltar}
                            accessibilityRole="button"
                            accessibilityLabel="Voltar ao perfil"
                            disabled={salvando}
                            style={({ pressed }) => [styles.voltar, pressed && styles.pressionado]}
                        >
                            <ArrowLeft size={22} color="#1D3329" />
                        </Pressable>
                        <Text accessibilityRole="header" style={styles.titulo}>Editar perfil</Text>
                    </View>

                    <View style={styles.identidade}>
                        <View style={styles.avatar}>
                            {uri && uri !== fotoComErro ? (
                                <Image
                                    source={{ uri }}
                                    style={styles.imagem}
                                    contentFit="cover"
                                    accessibilityLabel="Foto do administrador"
                                    onError={() => setFotoComErro(uri)}
                                />
                            ) : <UserRound size={28} color="#2B5443" />}
                        </View>
                        <View style={styles.identidadeTexto}>
                            <Text style={styles.nome} numberOfLines={2}>{tituloConta}</Text>
                            <View style={styles.funcao}>
                                <ShieldCheck size={15} color="#2B5443" />
                                <Text style={styles.funcaoTexto}>Administrador</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.cartao}>
                        <Text accessibilityRole="header" style={styles.secao}>Dados pessoais</Text>
                        <Campo
                            rotulo="Nome completo"
                            Icone={UserRound}
                            valor={nome}
                            onChangeText={(valor) => alterarCampo(setNome, valor)}
                            editable={!salvando}
                            placeholder="Seu nome completo"
                            autoComplete="name"
                            autoCapitalize="words"
                        />
                        <Campo
                            rotulo="Telefone"
                            Icone={Phone}
                            valor={telefone}
                            onChangeText={(valor) => alterarCampo(setTelefone, mascaraTelefone(valor))}
                            editable={!salvando}
                            placeholder="(00) 00000-0000"
                            keyboardType="phone-pad"
                            autoComplete="tel"
                            maxLength={15}
                        />
                    </View>

                    <View style={styles.cartao}>
                        <Text accessibilityRole="header" style={styles.secao}>Dados da conta</Text>
                        <Campo rotulo="E-mail" Icone={Mail} valor={usuario?.email} />
                        <Campo rotulo="CPF" Icone={IdCard} valor={mascaraCpf(usuario?.cpf)} />
                    </View>

                    {feedback && (
                        <Text accessibilityRole="alert" style={[styles.feedback, feedback.erro ? styles.feedbackErro : styles.feedbackSucesso]}>
                            {feedback.texto}
                        </Text>
                    )}

                    <View style={styles.acoes}>
                        <Pressable
                            onPress={voltar}
                            accessibilityRole="button"
                            disabled={salvando}
                            style={({ pressed }) => [styles.cancelar, pressed && styles.pressionado]}
                        >
                            <Text style={styles.cancelarTexto}>Cancelar</Text>
                        </Pressable>
                        <Pressable
                            onPress={salvar}
                            style={[styles.salvar, salvarDesabilitado && styles.salvarDesabilitado]}
                            disabled={salvarDesabilitado}
                            accessibilityRole="button"
                            accessibilityState={{ disabled: salvarDesabilitado, busy: salvando }}
                        >
                            {salvando && <ActivityIndicator size="small" color="#FFFFFF" />}
                            <Text style={styles.salvarTexto}>{salvando ? 'Salvando…' : 'Salvar alterações'}</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
