import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { ArrowLeft, IdCard, Info, Mail, Phone, ShieldCheck, UserRound } from 'lucide-react-native';

import { useAuth } from '../../context/authContext';
import { api } from '../../services/api';
import { mascaraCpf, mascaraTelefone } from '../../utils/formularios';
import styles from '../../styles/Admin/editarPerfilAdmin';

function Campo({ rotulo, Icone, valor, onChangeText, placeholder, ...props }) {
    const [focado, setFocado] = useState(false);
    const editavel = Boolean(onChangeText);

    return (
        <View style={styles.campo}>
            <Text style={styles.rotulo}>{rotulo}</Text>
            <View style={[styles.controle, !editavel && styles.leitura, focado && styles.foco]}>
                <Icone size={18} color={focado ? '#2563EB' : '#64748B'} />
                {editavel ? (
                    <TextInput
                        accessibilityLabel={rotulo}
                        style={styles.input}
                        value={valor}
                        onChangeText={onChangeText}
                        onFocus={() => setFocado(true)}
                        onBlur={() => setFocado(false)}
                        placeholder={placeholder}
                        placeholderTextColor="#64748B"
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
    const { usuario } = useAuth();
    const [nome, setNome] = useState(usuario?.nome ?? '');
    const [telefone, setTelefone] = useState(() => mascaraTelefone(usuario?.telefone));
    const [fotoComErro, setFotoComErro] = useState(null);

    const foto = usuario?.foto_perfil ?? usuario?.foto;
    const uri = foto ? api.getUri({ url: foto }) : null;
    const tituloConta = nome.trim() || 'Administrador';
    const voltar = () => navigation.goBack();

    return (
        <SafeAreaView style={styles.tela}>
            <KeyboardAvoidingView style={styles.tela} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
                    <View style={styles.cabecalho}>
                        <Pressable
                            onPress={voltar}
                            accessibilityRole="button"
                            accessibilityLabel="Voltar ao perfil"
                            style={({ pressed }) => [styles.voltar, pressed && styles.pressionado]}
                        >
                            <ArrowLeft size={22} color="#0F172A" />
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
                            ) : <UserRound size={28} color="#2563EB" />}
                        </View>
                        <View style={styles.identidadeTexto}>
                            <Text style={styles.nome} numberOfLines={2}>{tituloConta}</Text>
                            <View style={styles.funcao}>
                                <ShieldCheck size={15} color="#2563EB" />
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
                            onChangeText={setNome}
                            placeholder="Seu nome completo"
                            autoComplete="name"
                            autoCapitalize="words"
                        />
                        <Campo
                            rotulo="Telefone"
                            Icone={Phone}
                            valor={telefone}
                            onChangeText={(valor) => setTelefone(mascaraTelefone(valor))}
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

                    <View style={styles.aviso}>
                        <Info size={17} color="#475569" />
                        <Text style={styles.avisoTexto}>As alterações não são salvas nesta prévia.</Text>
                    </View>

                    <View style={styles.acoes}>
                        <Pressable
                            onPress={voltar}
                            accessibilityRole="button"
                            style={({ pressed }) => [styles.cancelar, pressed && styles.pressionado]}
                        >
                            <Text style={styles.cancelarTexto}>Cancelar</Text>
                        </Pressable>
                        <Pressable style={styles.salvar} disabled accessibilityRole="button" accessibilityState={{ disabled: true }}>
                            <Text style={styles.salvarTexto}>Salvar alterações</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
