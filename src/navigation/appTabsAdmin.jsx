import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Inicio from "../screens/Admin/inicioAdmin.jsx";
import { DashboardProvider } from "../context/DashboardContext";
import Perfil from "../screens/Admin/perfilAdmin.jsx";
import Medicos from "../screens/Admin/medicos.jsx"
import Especialidade from "../screens/Admin/especialidades.jsx"

import BottomTabs from "../components/bottomTabs/index.jsx";
import { TABS_ADMIN } from "../navigation/typeTabs.js"
console.log(BottomTabs);

const Tab = createBottomTabNavigator();

function InicioComDashboard(props) {
    return (
        <DashboardProvider>
            <Inicio {...props} />
        </DashboardProvider>
    );
}

export default function AppTabs() {
    return (
        <Tab.Navigator
            screenOptions={{ headerShown: false }}
            tabBar={(props) => (
                <BottomTabs
                    {...props}
                    tabs={TABS_ADMIN}
                />
            )}
        >
            <Tab.Screen
                name="InicioAdmin"
                component={InicioComDashboard}
            />

            <Tab.Screen
                name="PerfilAdmin"
                component={Perfil}
            />

            <Tab.Screen
                name="MedicosAdmin"
                component={Medicos}
            />

             <Tab.Screen
                name="EspecialidadesAdmin"
                component={Especialidade}
            />

        </Tab.Navigator>
    );
}