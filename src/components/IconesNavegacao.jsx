import { MaterialCommunityIcons } from "@expo/vector-icons";

/* Ícones preenchidos do menu inferior (mesmo estilo do design do Acolhe). */
const criar = (name) =>
  function Icone({ size = 24, color }) {
    return <MaterialCommunityIcons name={name} size={size} color={color} />;
  };

export const IconeInicio = criar("home");
export const IconeAgendar = criar("calendar-check");
export const IconePerfil = criar("account-circle");
export const IconeMedicos = criar("stethoscope");
export const IconeEspecialidades = criar("heart-pulse");
export const IconeAgenda = criar("calendar-month");
export const IconePacientes = criar("account-group");
