import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { useAuth } from "../context/authContext";

import Login from "../screens/Login";
import Cadastro from "../screens/Cadastro";
import EditarPerfil from "../screens/user/editarPerfil";

import AppTabsPaciente from "./appTabsPacientes";
import AppTabsAdmin from "./appTabsAdmin";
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
              name="AppTabsAdmin"
              component={AppTabsAdmin}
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
              name="AppTabsPaciente"
              component={AppTabsPaciente}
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
