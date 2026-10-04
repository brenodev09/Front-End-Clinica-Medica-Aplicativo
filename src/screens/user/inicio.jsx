import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {useAuth} from "../../context/authContext.jsx"
import {
  Bell,
  ArrowRight,
  ChevronRight,
  Calendar,
  Clock,
  Heart,
  HeartPulse,
  Baby,
  Sparkles,
  Bone,
  Brain,
  Eye,
  Stethoscope,
  Home as HomeIcon,
  CalendarDays,
  Users,
  User,
  Droplets,
  ShieldPlus,
} from 'lucide-react-native';

import styles from '../../styles/user/inicial';

const BLUE = '#1E6BFF';
const MUTED = '#8A97AB';

/* Imagens da web (troque os links quando quiser) */
const IMAGES = {
  user: 'https://i.pravatar.cc/200?img=47',
  heroDoctor:
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
  nextDoctor:
    'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80',
};

const SPECIALTIES = [
  { id: 'cardio', label: 'Cardiologia', Icon: HeartPulse },
  { id: 'pedia', label: 'Pediatria', Icon: Baby },
  { id: 'derma', label: 'Dermatologia', Icon: Sparkles },
  { id: 'orto', label: 'Ortopedia', Icon: Bone },
  { id: 'psico', label: 'Psicologia', Icon: Brain },
  { id: 'oftal', label: 'Oftalmologia', Icon: Eye },
  { id: 'clinico', label: 'Clínico Geral', Icon: Stethoscope },
];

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

  if (failed) {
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

export default function Home() {
  const insets = useSafeAreaInsets();
  const {usuario} = useAuth()

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F6FB" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 120 },
        ]}
      >
        {/* ---------- Cabeçalho ---------- */}
        <View style={styles.header}>
          <RemoteImage uri={IMAGES.user} style={styles.avatar} iconSize={22} />

          <View style={styles.headerTexts}>
            <Text style={styles.greeting}>Olá, <Text>{usuario?.nome || "Visitante"}</Text> 👋</Text>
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

            <TouchableOpacity style={styles.heroButton} activeOpacity={0.85}>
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
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Especialidades</Text>
          <Text style={styles.sectionLink}>Ver todas</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bleed}
          contentContainerStyle={styles.specialtiesRow}
        >
          {SPECIALTIES.map(({ id, label, Icon }, index) => {
            const active = index === 0;
            return (
              <View key={id} style={styles.specialtyItem}>
                <View
                  style={[styles.specialtyCircle, active && styles.specialtyCircleActive]}
                >
                  <Icon
                    size={26}
                    color={active ? '#FFFFFF' : BLUE}
                    strokeWidth={2}
                  />
                </View>
                <Text
                  style={[styles.specialtyLabel, active && styles.specialtyLabelActive]}
                  numberOfLines={1}
                >
                  {label}
                </Text>
              </View>
            );
          })}
        </ScrollView>

        {/* ---------- Próxima consulta ---------- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Próxima consulta</Text>
          <Text style={styles.sectionLink}>Ver todas</Text>
        </View>

        <View style={styles.appointmentCard}>
          <View style={styles.appointmentTop}>
            <RemoteImage
              uri={IMAGES.nextDoctor}
              style={styles.doctorPhoto}
              iconSize={24}
            />

            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>Dr. Carlos Mendes</Text>
              <Text style={styles.doctorSpecialty}>Cardiologista</Text>
            </View>

            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Confirmada</Text>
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
                <Text style={styles.metaValue}>Ter, 06 Out</Text>
              </View>
            </View>

            <View style={styles.metaItem}>
              <View style={styles.metaIcon}>
                <Clock size={16} color={BLUE} strokeWidth={2} />
              </View>
              <View>
                <Text style={styles.metaLabel}>Horário</Text>
                <Text style={styles.metaValue}>09:30</Text>
              </View>
            </View>

            <View style={styles.chevronCircle}>
              <ChevronRight size={18} color={BLUE} strokeWidth={2.5} />
            </View>
          </View>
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

      {/* ---------- Barra de navegação inferior ---------- */}
      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        {TABS.map(({ id, label, Icon, active }) => (
          <TouchableOpacity key={id} style={styles.tabItem} activeOpacity={0.7}>
            <View style={[styles.tabIconWrap, active && styles.tabIconWrapActive]}>
              <Icon size={22} color={active ? BLUE : MUTED} strokeWidth={2} />
            </View>
            <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}