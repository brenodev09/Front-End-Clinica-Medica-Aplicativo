import {
  Home,
  CalendarDays,
  Users,
  User,
  Stethoscope,
  Settings,
} from "lucide-react-native";

export const TABS_PACIENTE = [
  { label: "Início", Icon: Home, route: "Inicio" },
  { label: "Consultas", Icon: CalendarDays, route: "MinhasConsultas" },
  { label: "Médicos", Icon: Users, route: "Medicos" },
  { label: "Perfil", Icon: User, route: "Perfil" },
];

export const TABS_MEDICO = [
  { label: "Início", Icon: Home, route: "InicioMedico" },
  { label: "Agenda", Icon: CalendarDays, route: "AgendaMedico" },
  { label: "Pacientes", Icon: Users, route: "PacientesMedico" },
  { label: "Perfil", Icon: User, route: "PerfilMedico" },
];  

export const TABS_ADMIN = [
  { label: "Painel", Icon: Home, route: "InicioAdmin" },
  { label: "Médicos", Icon: Stethoscope, route: "MedicosAdmin" },
  { label: "Especialidades", Icon: Settings, route: "EspecialidadesAdmin" },
  { label: "Perfil", Icon: User, route: "PerfilAdmin" },
];