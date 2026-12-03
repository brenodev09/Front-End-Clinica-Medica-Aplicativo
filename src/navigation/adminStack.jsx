import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AppTabsAdmin from "./appTabsAdmin";
import EditarPerfilAdmin from "../screens/Admin/editarPerfilAdmin";
import AlterarSenhaAdmin from "../screens/Admin/alterarSenhaAdmin";
import CadastrarEspecialidade from "../screens/Admin/cadastrarEspecialidade";
import EditarEspecialidade from "../screens/Admin/editarEspecialidade";
import CadastrarMedico from "../screens/Admin/cadastrarMedico"
import EditarMedico from "../screens/Admin/editarMedico"
import GerenciarAgendaMedico from "../screens/Admin/gerenciarAgendaMedico"
import CadastrarDisponibilidade from "../screens/Admin/cadastrarDisponibilidade"
import EditarDisponibilidade from "../screens/Admin/editarDisponibilidade";
import AdicionarBloqueioAgenda from "../screens/Admin/adicionarBloqueioAgenda"
import EditarBloqueioAgenda from "../screens/Admin/editarBloqueioAgenda"
import GerenciarConsultas from "../screens/Admin/gerenciarConsultas";
import GerenciarSolicitacoes from "../screens/Admin/gerenciarSolicitacoes";
import GerenciarPacientes from "../screens/Admin/gerenciarPacientes";
import DetalhesPaciente from "../screens/Admin/detalhesPaciente";


const Stack = createNativeStackNavigator();

export default function AdminStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, animation: "slide_from_right", animationDuration: 300 }}
    >
      <Stack.Screen
        name="AdminTabs"
        component={AppTabsAdmin}
      />

      <Stack.Screen
        name="EditarPerfilAdmin"
        component={EditarPerfilAdmin}
      />

      <Stack.Screen
        name="AlterarSenhaAdmin"
        component={AlterarSenhaAdmin}
      />

      <Stack.Screen
        name="GerenciarConsultas"
        component={GerenciarConsultas}
      />

      <Stack.Screen
        name="GerenciarSolicitacoes"
        component={GerenciarSolicitacoes}
      />

      <Stack.Screen
        name="GerenciarPacientes"
        component={GerenciarPacientes}
      />

      <Stack.Screen
        name="DetalhesPaciente"
        component={DetalhesPaciente}
      />

      <Stack.Screen
        name="CadastrarEspecialidade"
        component={CadastrarEspecialidade}
      />

      <Stack.Screen
        name="EditarEspecialidade"
        component={EditarEspecialidade}
      />

      <Stack.Screen
        name="CadastrarMedico"
        component={CadastrarMedico}
      />

      <Stack.Screen
        name="EditarMedico"
        component={EditarMedico}
      />

      <Stack.Screen
        name="GerenciarAgendaMedico"
        component={GerenciarAgendaMedico}
      />

      <Stack.Screen
        name="CadastrarDisponibilidade"
        component={CadastrarDisponibilidade}
      />


      <Stack.Screen
        name="EditarDisponibilidade"
        component={EditarDisponibilidade}
      />


      <Stack.Screen
        name="AdicionarBloqueioAgenda"
        component={AdicionarBloqueioAgenda}
      />


      <Stack.Screen
        name="EditarBloqueioAgenda"
        component={EditarBloqueioAgenda}
      />





    </Stack.Navigator>
  );
}
