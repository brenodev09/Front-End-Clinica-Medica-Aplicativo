import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { useAuth } from "../context/authContext";

import Login from "../screens/Login";
import Cadastro from "../screens/Cadastro";
import AppTabs from "./appTabs";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { usuario } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {usuario ? (
        <Stack.Screen
          name="AppTabs"
          component={AppTabs}
        />
      ) : (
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
      )}
    </Stack.Navigator>
  );
}