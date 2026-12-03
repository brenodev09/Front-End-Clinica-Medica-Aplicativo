import Entrada from '../../components/Entrada';
import React, { useState } from 'react';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ModalEspecialidades from '../../components/ModalEspecialidades';
import { useAuth } from "../../context/authContext.jsx"
import { useProximaConsulta } from '../../hooks/useProximaConsulta';
import { useEspecialidadesAtivas } from '../../hooks/useEspecialidadesAtivas';
import { api } from '../../services/api.js';
import { urlFotoMedico } from '../../services/medicos';
import { obterIconeEspecialidade } from "../../utils/iconsEspecialidades.js"
import {
  Bell,
  ArrowRight,
  ChevronRight,
  Calendar,
  Clock,
  Heart,
  Stethoscope,
  Droplets,
  ShieldCheck,
} from 'lucide-react-native';

import styles from '../../styles/user/inicial.js';
import { cores } from '../../theme';

const BRAND = cores.verde;

const urlImagem = (caminho) => (caminho ? `${api.defaults.baseURL}${caminho}` : null);

const TIPS = [
  {
    id: 'checkup',
    tag: 'Prevenção',
    title: 'Check-up anual: cuidar hoje é viver melhor amanhã',
    cor: cores.verde,
    Icon: ShieldCheck,
  },
  {
    id: 'agua',
    tag: 'Dica',
    title: 'Beba água ao longo do dia e mantenha o corpo em equilíbrio',
    cor: cores.verdeMedio,
    Icon: Droplets,
  },
  {
    id: 'saude',
    tag: 'Campanha',
    title: 'Exames em dia salvam vidas: agende o seu',
    cor: cores.verdeProfundo,
    Icon: Heart,
  },
];

/* Imagem remota com fallback visual caso o link falhe */
function RemoteImage({ uri, style, fallbackStyle, iconSize = 28, inicial }) {
  const [failed, setFailed] = useState(false);

  if (!uri || failed) {
    return (
      <View style={[style, styles.imageFallback, fallbackStyle]}>
        {inicial ? (
          <Text style={styles.inicialTexto}>{inicial}</Text>
        ) : (
          <Stethoscope size={iconSize} color={BRAND} strokeWidth={2} />
        )}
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
  const navigation = useNavigation();

  const { usuario } = useAuth()
  const primeiroNome = usuario?.nome?.trim().split(/\s+/)[0] || 'Visitante';
  const fotoPerfil = usuario?.foto_perfil;
  const { consulta, mensagem, carregando } = useProximaConsulta();

  const {
    especialidades,
    catalogo,
    carregando: carregandoEsp,
    erro: erroEsp,
  } = useEspecialidadesAtivas();
  const [especialidadeSelecionada, setEspecialidadeSelecionada] = useState(null);
  const [modalEspecialidadesAberto, setModalEspecialidadesAberto] = useState(false);

  const abrirMedicosEspecialidade = ({ id, nome, descricao, imagem }) => {
    navigation.getParent()?.navigate("MedicosEspecialidade", {
      especialidade: { id, nome, descricao, imagem },
    });
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={cores.verde} />

      {/* ---------- Cabeçalho ---------- */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <RemoteImage
          key={fotoPerfil}
          uri={fotoPerfil}
          style={styles.avatar}
          iconSize={22}
          inicial={primeiroNome.charAt(0).toUpperCase()}
        />

        <View style={styles.headerTexts}>
          <Text style={styles.greeting} numberOfLines={1}>Olá, {primeiroNome}</Text>
          <Text style={styles.greetingSub}>Vamos cuidar da sua saúde hoje?</Text>
        </View>

        <TouchableOpacity style={styles.bellButton} activeOpacity={0.8} accessibilityLabel="Notificações">
          <Bell size={22} color={cores.creme} strokeWidth={2} />
          <View style={styles.bellDot} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ---------- Card principal ---------- */}
        <Entrada ordem={0}>
        <View style={styles.hero}>
          <View style={styles.heroCircle} />

          <View style={styles.heroContent}>
            <View style={styles.heroTag}>
              <Text style={styles.heroTagText}>Cuidado e saúde</Text>
            </View>
            <Text style={styles.heroTitle}>Cuide da sua saúde hoje</Text>
            <Text style={styles.heroText}>
              Agende consultas com especialistas em poucos toques
            </Text>

            <TouchableOpacity
              style={styles.heroButton}
              activeOpacity={0.85}
              accessibilityRole="button"
              onPress={() => navigation.navigate("CentralAgendamento")}
            >
              <Text style={styles.heroButtonText}>Agendar consulta</Text>
              <View style={styles.heroButtonIcon}>
                <ArrowRight size={18} color={cores.creme} strokeWidth={2.5} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        </Entrada>

        {/* ---------- Especialidades ---------- */}
        <Entrada ordem={1}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Especialidades</Text>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Ver todas as especialidades"
            onPress={() => setModalEspecialidadesAberto(true)}
          >
            <Text style={styles.sectionLink}>Ver todas</Text>
          </TouchableOpacity>
        </View>

        {carregandoEsp ? (
          <ActivityIndicator color={BRAND} style={styles.specialtiesState} />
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
                  onPress={() => abrirMedicosEspecialidade(esp)}
                >
                  <View
                    style={[styles.specialtyCircle, active && styles.specialtyCircleActive]}
                  >
                    {Icon ? (
                      <Icon size={26} color={active ? cores.creme : BRAND} strokeWidth={2} />
                    ) : uri ? (
                      <RemoteImage
                        uri={uri}
                        style={styles.specialtyImage}
                        fallbackStyle={styles.specialtyImageFallback}
                        iconSize={26}
                      />
                    ) : (
                      <Stethoscope size={26} color={active ? cores.creme : BRAND} strokeWidth={2} />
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
        </Entrada>

        {/* ---------- Próxima consulta ---------- */}
        <Entrada ordem={2}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Próxima consulta</Text>
          <TouchableOpacity onPress={() => navigation.navigate("MinhasConsultas")} accessibilityRole="button">
            <Text style={styles.sectionLink}>Ver todas</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.appointmentCard}>
          {consulta ? (<>

          <View style={styles.appointmentTop}>
            <RemoteImage
              key={consulta.foto_medico}
              uri={urlFotoMedico(consulta.foto_medico)}
              style={styles.doctorPhoto}
              iconSize={24}
              inicial={consulta.nome_medico?.replace(/^(dr|dra)\.?\s+/i, '').charAt(0).toUpperCase()}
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
                <Calendar size={16} color={cores.verde} strokeWidth={2} />
              </View>
              <View>
                <Text style={styles.metaLabel}>Data</Text>
                <Text style={styles.metaValue}>{consulta.dataFormatada}</Text>
              </View>
            </View>

            <View style={styles.metaItem}>
              <View style={styles.metaIcon}>
                <Clock size={16} color={cores.verde} strokeWidth={2} />
              </View>
              <View>
                <Text style={styles.metaLabel}>Horário</Text>
                <Text style={styles.metaValue}>{consulta.horario}</Text>
              </View>
            </View>

            <View style={styles.chevronCircle}>
              <ChevronRight size={18} color={cores.creme} strokeWidth={2.5} />
            </View>
          </View>
          </>) : carregando ? (
            <ActivityIndicator size="small" color={BRAND} accessibilityLabel="Carregando próxima consulta" />
          ) : (
            <Text style={styles.metaValue}>{mensagem}</Text>
          )}
        </View>
        </Entrada>

        {/* ---------- Campanhas e dicas ---------- */}
        <Entrada ordem={3}>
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
          {TIPS.map(({ id, tag, title, cor, Icon }) => (
            <View
              key={id}
              style={[styles.tipCard, { backgroundColor: cor }]}
            >
              <View style={styles.tipIconWrap}>
                <Icon size={20} color={cores.creme} strokeWidth={2} />
              </View>

              <View style={styles.tipTexts}>
                <Text style={styles.tipTag}>{tag}</Text>
                <Text style={styles.tipTitle} numberOfLines={3}>
                  {title}
                </Text>
              </View>

              <View style={styles.tipLinkRow}>
                <Text style={styles.tipLink}>Saiba mais</Text>
                <ArrowRight size={14} color={cores.creme} strokeWidth={2.5} />
              </View>
            </View>
          ))}
        </ScrollView>
        </Entrada>
      </ScrollView>
      {modalEspecialidadesAberto && (
        <ModalEspecialidades
          especialidades={catalogo}
          carregando={carregandoEsp}
          erro={erroEsp}
          onFechar={() => setModalEspecialidadesAberto(false)}
          onSelecionar={abrirMedicosEspecialidade}
        />
      )}

    </View>
  );
}
