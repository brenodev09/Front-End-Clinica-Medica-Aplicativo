import {
  IconeInicio,
  IconeAgenda,
  IconePacientes,
  IconePerfil,
  IconeMedicos,
  IconeEspecialidades,
} from "../components/IconesNavegacao";

export const TABS_MEDICO = [
  { label: "Início", Icon: IconeInicio, route: "InicioMedico" },
  { label: "Agenda", Icon: IconeAgenda, route: "AgendaMedico" },
  { label: "Pacientes", Icon: IconePacientes, route: "PacientesMedico" },
  { label: "Perfil", Icon: IconePerfil, route: "PerfilMedico" },
];

export const TABS_ADMIN = [
  { label: "Painel", Icon: IconeInicio, route: "InicioAdmin" },
  { label: "Médicos", Icon: IconeMedicos, route: "MedicosAdmin" },
  { label: "Especialidades", Icon: IconeEspecialidades, route: "EspecialidadesAdmin" },
  { label: "Perfil", Icon: IconePerfil, route: "PerfilAdmin" },
];
