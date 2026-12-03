import { View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { useAuth } from "../context/authContext";

import Login from "../screens/Login";
import Cadastro from "../screens/Cadastro";
import SplashOverlay from "../components/SplashOverlay";

import AdminStack from "./adminStack";
import PacienteStack from "./pacienteStack"
import AppTabsMedico from "./appTabsMedico";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { usuario, carregando, transicao } = useAuth();

  // A tela de carregamento cobre a abertura do app e as trocas
  // Login/Cadastro -> início (e o caminho de volta ao sair da conta).
  const mostrarCarregamento = carregando || !!transicao;

  return (
    <View style={{ flex: 1 }}>
      {!carregando && (
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            animationDuration: 320,
            gestureEnabled: true,
          }}
        >
          {!usuario ? (
            <>
              <Stack.Screen
                name="Login"
                component={Login}
                options={{ animation: "fade" }}
              />

              <Stack.Screen
                name="Cadastro"
                component={Cadastro}
                options={{ animation: "slide_from_bottom", animationDuration: 380 }}
              />
            </>
          ) : (
            <>
              {usuario.tipo === "admin" && (
                <Stack.Screen
                  name="AdminStack"
                  component={AdminStack}
                  options={{ animation: "fade" }}
                />
              )}

              {usuario.tipo === "medico" && (
                <Stack.Screen
                  name="AppTabsMedico"
                  component={AppTabsMedico}
                  options={{ animation: "fade" }}
                />
              )}

              {usuario.tipo === "paciente" && (
                <Stack.Screen
                  name="PacienteStack"
                  component={PacienteStack}
                  options={{ animation: "fade" }}
                />
              )}
            </>
          )}
        </Stack.Navigator>
      )}

      <SplashOverlay
        visivel={mostrarCarregamento}
        mensagem={transicao?.mensagem}
      />
    </View>
  );
}
