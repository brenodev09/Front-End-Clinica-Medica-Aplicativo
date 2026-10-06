import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Inicio from "../screens/user/inicio";
import Perfil from "../screens/user/perfil";

import BottomTabs from "../components/bottomTabs/index.jsx";
console.log(BottomTabs);

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => (
        <BottomTabs {...props} />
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

    </Tab.Navigator>
  );
}