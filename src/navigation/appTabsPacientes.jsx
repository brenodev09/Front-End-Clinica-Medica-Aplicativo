import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Inicio from "../screens/user/inicio.jsx";
import Perfil from "../screens/user/perfil.jsx";
import MinhasConsultas from "../screens/user/minhasConsultas.jsx"

import BottomTabs from "../components/bottomTabs/index.jsx";
import { TABS_PACIENTE } from "../navigation/typeTabs.js"
console.log(BottomTabs);

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <BottomTabs
          {...props}
          tabs={TABS_PACIENTE}
        />
      )}
    >
      <Tab.Screen
        name="Inicio"
        component={Inicio}
      />

      <Tab.Screen
        name="Perfil"
        component={Perfil}
      />

      <Tab.Screen
        name="MinhasConsultas"
        component={MinhasConsultas}
      />

    </Tab.Navigator>
  );
}