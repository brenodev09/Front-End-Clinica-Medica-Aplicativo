import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AppTabsPaciente from "../navigation/appTabsPacientes"
import MedicosEspecialidade from "../screens/user/especialidade"
import AgendarConsulta from "../screens/user/agendamentoConsulta"
import EditarConsulta from "../screens/user/editarConsulta"
import EditarPerfil from "../screens/user/editarPerfil"
import MinhasConsultas from "../screens/user/minhasConsultas"
import MinhasSolicitacoes from "../screens/user/minhasSolicitacoes"

const Stack = createNativeStackNavigator()

export default function PacienteStack() {
    return (
        <Stack.Navigator
            screenOptions={{ headerShown: false, animation: "slide_from_right", animationDuration: 300 }} >

            <Stack.Screen
                name="AppTabsPaciente"
                component={AppTabsPaciente}
            />

            <Stack.Screen
                name="MedicosEspecialidade"
                component={MedicosEspecialidade}
            />

            <Stack.Screen
                name="AgendarConsulta"
                component={AgendarConsulta}
            />

            <Stack.Screen
                name="MinhasConsultas"
                component={MinhasConsultas}
            />

            <Stack.Screen
                name="EditarConsulta"
                component={EditarConsulta}
            />

            <Stack.Screen
                name="EditarPerfil"
                component={EditarPerfil}
            />

            <Stack.Screen
                name="MinhasSolicitacoes"
                component={MinhasSolicitacoes}
            />

        </Stack.Navigator>


    )
}
