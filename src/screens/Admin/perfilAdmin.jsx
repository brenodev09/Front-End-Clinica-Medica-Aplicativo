import FotoPerfilConta from "../../components/FotoPerfilConta";
import { useEffect, React, useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Pressable,
    StatusBar,
    ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
    User,
    Lock,
    Bell,
    Info,
    ShieldCheck,
    ChevronRight,
    LogOut,
} from 'lucide-react-native';

import styles from '../../styles/Admin/perfilAdmin';
import { api } from "../../services/api"
import { useAuth } from '../../context/authContext';


const PRIMARY = '#2563EB';
const CHEVRON = '#94A3B8';
const DANGER = '#DC2626';

/* Iniciais exibidas quando não há foto de perfil */
function obterIniciais(nome = '') {
    const partes = nome.trim().split(/\s+/).filter(Boolean);
    if (partes.length === 0) return 'A';
    if (partes.length === 1) return partes[0][0].toUpperCase();
    return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

function SecaoMenu({ titulo, itens }) {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionLabel}>{titulo}</Text>

            <View style={styles.group}>
                {itens.map(({ id, label, Icon, onPress }, index) => (
                    <Pressable
                        key={id}
                        onPress={onPress}
                        accessibilityRole="button"
                        accessibilityLabel={label}
                        style={({ pressed }) => [
                            styles.row,
                            index < itens.length - 1 && styles.rowDivider,
                            pressed && styles.rowPressed,
                        ]}
                    >
                        <View style={styles.rowIcon}>
                            <Icon size={19} color={PRIMARY} strokeWidth={2} />
                        </View>
                        <Text style={styles.rowLabel}>{label}</Text>
                        <ChevronRight size={18} color={CHEVRON} strokeWidth={2} />
                    </Pressable>
                ))}
            </View>
        </View>
    );
}

/*
 * Props pensadas para receber dados e ações depois:
 *  - usuario: { nome, email, foto }
 *  - onNotificacoes, onSobre, onSair
 */
export default function PerfilAdmin({
    navigation,
    onNotificacoes,
    onSobre,
    onSair,
}) {
    const insets = useSafeAreaInsets();

    const { usuario, logout } = useAuth();

    const nome = usuario?.nome ?? '';
    const email = usuario?.email ?? '';
    const foto = usuario?.foto_perfil ?? usuario?.foto ?? null;
    const [carregandoLogout, setCarregandoLogout] = useState(false);
    const [erroLogout, setErroLogout] = useState(null);


    const secaoConta = [
        { id: 'editar', label: 'Editar perfil', Icon: User, onPress: () => navigation.navigate("EditarPerfilAdmin") },
        { id: 'seguranca', label: 'Segurança e senha', Icon: Lock, onPress: () => navigation.navigate("AlterarSenhaAdmin") },
        { id: 'notificacoes', label: 'Notificações', Icon: Bell, onPress: onNotificacoes },
    ];

    const secaoApp = [
        { id: 'sobre', label: 'Sobre o aplicativo', Icon: Info, onPress: onSobre },
    ];

    async function sairConta() {
        try {
            setErroLogout(null);
            setCarregandoLogout(true);

            await logout();
        } catch (error) {
            console.error("Erro ao sair da conta:", error);

            setErroLogout(
                error?.message || "Não foi possível sair da conta."
            );
        } finally {
            setCarregandoLogout(false);
        }
    }


    return (
        <View style={styles.screen}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingTop: insets.top + 16,
                    paddingBottom: insets.bottom + 32,
                }}
            >
                <View style={styles.content}>
                    {/* ---------- Cabeçalho ---------- */}
                    <Text style={styles.title}>Meu perfil</Text>

                    {/* ---------- Identificação ---------- */}
                    <View style={styles.identity}>
                        <FotoPerfilConta
                            foto={foto}
                            iniciais={obterIniciais(nome)}
                            avatarStyle={styles.avatar}
                            imagemStyle={styles.avatarImage}
                            iniciaisStyle={styles.avatarText}
                        />

                        <Text style={styles.name} numberOfLines={1}>
                            {nome}
                        </Text>
                        <Text style={styles.email} numberOfLines={1}>
                            {email}
                        </Text>

                        <View style={styles.roleBadge}>
                            <ShieldCheck size={14} color={PRIMARY} strokeWidth={2.2} />
                            <Text style={styles.roleText}>Administrador</Text>
                        </View>
                    </View>

                    {/* ---------- Opções ---------- */}
                    <SecaoMenu titulo="Conta" itens={secaoConta} />
                    <SecaoMenu titulo="Aplicativo" itens={secaoApp} />

                    {/* ---------- Sair da conta ---------- */}
                    <Pressable
                        onPress={sairConta}
                        disabled={carregandoLogout}
                        accessibilityRole="button"
                        accessibilityLabel="Sair da conta"
                        style={({ pressed }) => [
                            styles.logoutButton,
                            (pressed || carregandoLogout) && styles.logoutButtonPressed,
                        ]}
                    >
                        {carregandoLogout ? (
                            <ActivityIndicator size="small" color={DANGER} />
                        ) : (
                            <LogOut size={20} color={DANGER} strokeWidth={2.2} />
                        )}
                        <Text style={styles.logoutText}>
                            {carregandoLogout ? 'Saindo...' : 'Sair da conta'}
                        </Text>
                    </Pressable>

                    {erroLogout && <Text style={styles.errorText}>{erroLogout}</Text>}
                </View>
            </ScrollView>
        </View>
    );
}
