import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Inicio from "../screens/Medico/inicioMedico.jsx";
import Perfil from "../screens/Medico/perfilMedico.jsx";

import BottomTabs from "../components/bottomTabs/index.jsx";
import { TABS_MEDICO } from "../navigation/typeTabs.js"
console.log(BottomTabs);

const Tab = createBottomTabNavigator();

export default function AppTabs() {
    return (
        <Tab.Navigator
            screenOptions={{ headerShown: false, animation: "fade" }}
            tabBar={(props) => (
                <BottomTabs
                    {...props}
                    tabs={TABS_MEDICO}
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

        </Tab.Navigator>
    );
}