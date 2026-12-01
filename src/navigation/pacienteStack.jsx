import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AppTabsPaciente from "../navigation/appTabsPacientes"
import MedicosEspecialidade from "../screens/user/especialidade"
import AgendarConsulta from "../screens/user/agendamentoConsulta"
import CentralAgendamento from "../screens/user/centralAgendamento"
import EditarConsulta from "../screens/user/editarConsulta"
import MinhasSolicitacoes from "../screens/user/minhasSolicitacoes"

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
                name="CentralAgendamento"
                component={CentralAgendamento}
            />

            <Stack.Screen
                name="AgendarConsulta"
                component={AgendarConsulta}
            />

            <Stack.Screen
                name="EditarConsulta"
                component={EditarConsulta}
            />

            <Stack.Screen
                name="MinhasSolicitacoes"
                component={MinhasSolicitacoes}
            />

        </Stack.Navigator>


    )
}
