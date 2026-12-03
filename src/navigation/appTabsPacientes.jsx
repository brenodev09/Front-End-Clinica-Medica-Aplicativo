import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { IconeAgendar, IconeInicio, IconePerfil } from "../components/IconesNavegacao";

import BarraAbasPaciente from "../components/bottomTabs/BarraAbasPaciente";
import CentralAgendamento from "../screens/user/centralAgendamento";
import Inicio from "../screens/user/inicio";
import Perfil from "../screens/user/perfil";

const Tab = createBottomTabNavigator();

const abas = [
  { name: "Inicio", component: Inicio, title: "Início", Icone: IconeInicio },
  { name: "CentralAgendamento", component: CentralAgendamento, title: "Agendar", Icone: IconeAgendar },
  { name: "Perfil", component: Perfil, title: "Perfil", Icone: IconePerfil },
];

const visuais = Object.fromEntries(abas.map(({ name, Icone }) => [name, { Icone }]));

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, animation: "fade" }}
      tabBar={(props) => <BarraAbasPaciente {...props} visuais={visuais} />}
    >
      {abas.map(({ name, component, title }) => (
        <Tab.Screen key={name} name={name} component={component} options={{ title }} />
      ))}
    </Tab.Navigator>
  );
}
