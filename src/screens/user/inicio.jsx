import React, { useState, useRef, useCallback } from 'react';
import { useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from "../../context/authContext.jsx"
import { useProximaConsulta } from '../../hooks/useProximaConsulta';
import { useEspecialidadesAtivas } from '../../hooks/useEspecialidadesAtivas';
import { api } from '../../services/api.js';
import { obterIconeEspecialidade } from "../../utils/iconsEspecialidades.js"
import {
  Bell,
  ArrowRight,
  ChevronRight,
  Calendar,
  Clock,
  Heart,
  Stethoscope,
  Home as HomeIcon,
  CalendarDays,
  Users,
  User,
  Droplets,
  ShieldPlus,
} from 'lucide-react-native';

import styles from '../../styles/user/inicial.js';

const BLUE = '#1E6BFF';
const MUTED = '#8A97AB';

/* Imagens da web (troque os links quando quiser) */
const IMAGES = {
  heroDoctor:
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
};

const urlImagem = (caminho) => (caminho ? `${api.defaults.baseURL}${caminho}` : null);

const TIPS = [
  {
    id: 'checkup',
    tag: 'Prevenção',
    title: 'Check-up anual: cuidar hoje é viver melhor amanhã',
    colors: ['#0B3FA8', '#1E6BFF'],
    Icon: ShieldPlus,
  },
  {
    id: 'agua',
    tag: 'Dica do dia',
    title: 'Beba água ao longo do dia e mantenha o corpo em equilíbrio',
    colors: ['#2F8CFF', '#6DB5FF'],
    Icon: Droplets,
  },
  {
    id: 'rosa',
    tag: 'Campanha',
    title: 'Outubro Rosa: a mamografia em dia salva vidas',
    colors: ['#E0568C', '#F28DB2'],
    Icon: Heart,
  },
];

const TABS = [
  { id: 'inicio', label: 'Início', Icon: HomeIcon, active: true },
  { id: 'consultas', label: 'Consultas', Icon: CalendarDays },
  { id: 'medicos', label: 'Médicos', Icon: Users },
  { id: 'perfil', label: 'Perfil', Icon: User },
];

/* Imagem remota com fallback visual caso o link falhe */
function RemoteImage({ uri, style, fallbackStyle, iconSize = 28 }) {
  const [failed, setFailed] = useState(false);

  if (!uri || failed) {
    return (
      <View style={[style, styles.imageFallback, fallbackStyle]}>
        <Stethoscope size={iconSize} color={BLUE} strokeWidth={2} />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={style}
      resizeMode="cover"
      onError={() => setFailed(true)}
    />
  );
}

export default function Home({ route }) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const { usuario } = useAuth()
  const primeiroNome = usuario?.nome?.trim().split(/\s+/)[0] || 'Visitante';
  const fotoPerfil = usuario?.foto_perfil;
  const { consulta, mensagem, carregando } = useProximaConsulta();

  const {
    especialidades,
    carregando: carregandoEsp,
    erro: erroEsp,
  } = useEspecialidadesAtivas();
  const [especialidadeSelecionada, setEspecialidadeSelecionada] = useState(null);
  const scrollRef = useRef(null);
  const [posicaoEspecialidades, setPosicaoEspecialidades] = useState(null);
  const abrirEspecialidades = route.params?.abrirEspecialidades;

  useFocusEffect(
    useCallback(() => {
      if (!abrirEspecialidades || posicaoEspecialidades === null) return;

      scrollRef.current?.scrollTo({ y: posicaoEspecialidades, animated: false });
      navigation.setParams({ abrirEspecialidades: undefined });
    }, [abrirEspecialidades, navigation, posicaoEspecialidades])
  );


  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F6FB" />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 120 },
        ]}
      >
        {/* ---------- Cabeçalho ---------- */}
        <View style={styles.header}>
          <RemoteImage key={fotoPerfil} uri={fotoPerfil} style={styles.avatar} iconSize={22} />

          <View style={styles.headerTexts}>
            <Text style={styles.greeting} numberOfLines={1}>Olá, {primeiroNome} 👋</Text>
            <Text style={styles.greetingSub}>Vamos cuidar da sua saúde hoje?</Text>
          </View>

          <TouchableOpacity style={styles.bellButton} activeOpacity={0.8}>
            <Bell size={22} color="#0F1B33" strokeWidth={2} />
            <View style={styles.bellDot} />
          </TouchableOpacity>
        </View>

        {/* ---------- Card principal ---------- */}
        <LinearGradient
          colors={['#0B3FA8', '#1E6BFF', '#4C9BFF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroCircle} />

          <View style={styles.heroContent}>
            <View style={styles.heroTag}>
              <Text style={styles.heroTagText}>Cuidado e saúde</Text>
            </View>
            <Text style={styles.heroTitle}>Cuide da sua saúde hoje</Text>
            <Text style={styles.heroText}>
              Agende consultas com especialistas em poucos toques.
            </Text>

            <TouchableOpacity
              style={styles.heroButton}
              activeOpacity={0.85}
              accessibilityRole="button"
              onPress={() => navigation.getParent()?.navigate("CentralAgendamento")}
            >
              <Text style={styles.heroButtonText}>Agendar consulta</Text>
              <View style={styles.heroButtonIcon}>
                <ArrowRight size={14} color="#FFFFFF" strokeWidth={2.5} />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.heroImageArea}>
            <RemoteImage
              uri={IMAGES.heroDoctor}
              style={styles.heroImage}
              fallbackStyle={styles.heroImageFallback}
              iconSize={48}
            />
            <LinearGradient
              colors={['#2A78FF', 'rgba(42,120,255,0)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0.7, y: 0 }}
              style={styles.heroImageFade}
              pointerEvents="none"
            />
          </View>
        </LinearGradient>

        {/* ---------- Especialidades ---------- */}
        <View
          style={styles.sectionHeader}
          onLayout={({ nativeEvent }) => setPosicaoEspecialidades(nativeEvent.layout.y)}
        >
          <Text style={styles.sectionTitle}>Especialidades</Text>
          <Text style={styles.sectionLink}>Ver todas</Text>
        </View>

        {carregandoEsp ? (
          <ActivityIndicator color={BLUE} style={styles.specialtiesState} />
        ) : erroEsp ? (
          <Text style={styles.specialtiesStateText}>
            Não foi possível carregar as especialidades.
          </Text>
        ) : especialidades.length === 0 ? (
          <Text style={styles.specialtiesStateText}>
            Nenhuma especialidade disponível no momento.
          </Text>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.bleed}
            contentContainerStyle={styles.specialtiesRow}
          >
            {especialidades.map((esp) => {
              const active = especialidadeSelecionada === esp.id;
              const Icon = obterIconeEspecialidade(esp.nome);
              const uri = urlImagem(esp.imagem);

              return (
                <TouchableOpacity
                  key={esp.id}
                  style={styles.specialtyItem}
                  onPress={() => {
                    navigation.getParent()?.navigate("MedicosEspecialidade", {
                      especialidade: {
                        id: esp.id,
                        nome: esp.nome,
                        descricao: esp.descricao,
                        imagem: esp.imagem,
                      },
                    });
                  }}
                >
                  <View
                    style={[styles.specialtyCircle, active && styles.specialtyCircleActive]}
                  >
                    {Icon ? (
                      <Icon size={26} color={active ? '#FFFFFF' : BLUE} strokeWidth={2} />
                    ) : uri ? (
                      <RemoteImage
                        uri={uri}
                        style={styles.specialtyImage}
                        fallbackStyle={styles.specialtyImageFallback}
                        iconSize={26}
                      />
                    ) : (
                      <Stethoscope size={26} color={active ? '#FFFFFF' : BLUE} strokeWidth={2} />
                    )}
                  </View>
                  <Text
                    style={[styles.specialtyLabel, active && styles.specialtyLabelActive]}
                    numberOfLines={1}
                  >
                    {esp.nome}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* ---------- Próxima consulta ---------- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Próxima consulta</Text>
          <TouchableOpacity onPress={() => navigation.navigate("MinhasConsultas", { abrirProximas: true })} accessibilityRole="button">
            <Text style={styles.sectionLink}>Ver todas</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.appointmentCard}>
          {consulta ? (<>

          <View style={styles.appointmentTop}>
            <RemoteImage
              uri={urlImagem(consulta.foto_medico)}
              style={styles.doctorPhoto}
              iconSize={24}
            />

            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{consulta.nome_medico}</Text>
              <Text style={styles.doctorSpecialty}>{consulta.especialidade}</Text>
            </View>

            <View style={[styles.statusBadge, consulta.fundoStatus]}>
              <View style={[styles.statusDot, consulta.pontoStatus]} />
              <Text style={[styles.statusText, consulta.textoStatus]}>{consulta.rotulo}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.appointmentBottom}>
            <View style={styles.metaItem}>
              <View style={styles.metaIcon}>
                <Calendar size={16} color={BLUE} strokeWidth={2} />
              </View>
              <View>
                <Text style={styles.metaLabel}>Data</Text>
                <Text style={styles.metaValue}>{consulta.dataFormatada}</Text>
              </View>
            </View>

            <View style={styles.metaItem}>
              <View style={styles.metaIcon}>
                <Clock size={16} color={BLUE} strokeWidth={2} />
              </View>
              <View>
                <Text style={styles.metaLabel}>Horário</Text>
                <Text style={styles.metaValue}>{consulta.horario}</Text>
              </View>
            </View>

            <View style={styles.chevronCircle}>
              <ChevronRight size={18} color={BLUE} strokeWidth={2.5} />
            </View>
          </View>
          </>) : carregando ? (
            <ActivityIndicator size="small" color={BLUE} accessibilityLabel="Carregando próxima consulta" />
          ) : (
            <Text style={styles.metaValue}>{mensagem}</Text>
          )}
        </View>

        {/* ---------- Campanhas e dicas ---------- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Campanhas e dicas</Text>
          <Text style={styles.sectionLink}>Ver mais</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bleed}
          contentContainerStyle={styles.tipsRow}
        >
          {TIPS.map(({ id, tag, title, colors, Icon }) => (
            <LinearGradient
              key={id}
              colors={colors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.tipCard}
            >
              <View style={styles.tipCircle} />

              <View style={styles.tipIconWrap}>
                <Icon size={20} color="#FFFFFF" strokeWidth={2} />
              </View>

              <View style={styles.tipTexts}>
                <Text style={styles.tipTag}>{tag}</Text>
                <Text style={styles.tipTitle} numberOfLines={3}>
                  {title}
                </Text>
              </View>

              <View style={styles.tipLinkRow}>
                <Text style={styles.tipLink}>Saiba mais</Text>
                <ArrowRight size={14} color="#FFFFFF" strokeWidth={2.5} />
              </View>
            </LinearGradient>
          ))}
        </ScrollView>
      </ScrollView>


    </View>
  );
}
