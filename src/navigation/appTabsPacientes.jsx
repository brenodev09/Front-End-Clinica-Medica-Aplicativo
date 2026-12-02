import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { CalendarPlus, House, UserRound } from "lucide-react-native";

import BarraAbasPaciente from "../components/bottomTabs/BarraAbasPaciente";
import CentralAgendamento from "../screens/user/centralAgendamento";
import Inicio from "../screens/user/inicio";
import Perfil from "../screens/user/perfil";

const Tab = createBottomTabNavigator();

const abas = [
  { name: "Inicio", component: Inicio, title: "Início", Icone: House },
  { name: "CentralAgendamento", component: CentralAgendamento, title: "Agendar", Icone: CalendarPlus, destaque: true },
  { name: "Perfil", component: Perfil, title: "Perfil", Icone: UserRound },
];

const visuais = Object.fromEntries(abas.map(({ name, Icone, destaque }) => [name, { Icone, destaque }]));

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BarraAbasPaciente {...props} visuais={visuais} />}
    >
      {abas.map(({ name, component, title }) => (
        <Tab.Screen key={name} name={name} component={component} options={{ title }} />
      ))}
    </Tab.Navigator>
  );
}
