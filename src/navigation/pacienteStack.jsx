import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AppTabsPaciente from "../navigation/appTabsPacientes"
import MedicosEspecialidade from "../screens/user/especialidade"
import AgendarConsulta from "../screens/user/agendamentoConsulta"
import EditarConsulta from "../screens/user/editarConsulta"

const Stack = createNativeStackNavigator()

export default function PacienteStack() {
    return (
        <Stack.Navigator
            screenOptions={{ headerShown: false }} >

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
                name="EditarConsulta"
                component={EditarConsulta}
            />

        </Stack.Navigator>


    )
}