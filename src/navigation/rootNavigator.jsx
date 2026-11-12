import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { useAuth } from "../context/authContext";

import Login from "../screens/Login";
import Cadastro from "../screens/Cadastro";
import EditarPerfil from "../screens/user/editarPerfil";

import AppTabsPaciente from "./appTabsPacientes";
import AdminStack from "./adminStack";
import PacienteStack from "./pacienteStack"
import AppTabsMedico from "./appTabsMedico";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { usuario, carregando } = useAuth();

  if (carregando) {
    return null;
  }

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
    >
      {!usuario ? (
        <>
          <Stack.Screen
            name="Login"
            component={Login}
          />

          <Stack.Screen
            name="Cadastro"
            component={Cadastro}
          />
        </>
      ) : (
        <>
          {usuario.tipo === "admin" && (
            <Stack.Screen
              name="AdminStack"
              component={AdminStack}
            />
          )}

          {usuario.tipo === "medico" && (
            <Stack.Screen
              name="AppTabsMedico"
              component={AppTabsMedico}
            />
          )}

          {usuario.tipo === "paciente" && (
            <Stack.Screen
              name="PacienteStack"
              component={PacienteStack}
            />
          )}
{/* 
          <Stack.Screen
            name="EditarPerfil"
            component={EditarPerfil}
          /> */}
        </>
      )}
    </Stack.Navigator>


  );
}
