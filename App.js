import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { AuthProvider } from "./src/context/authContext";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// telas de login e cadastro
import Cadastro from "./src/screens/Cadastro";
import Login from "./src/screens/Login";

// telas do usuario
import Inicio from "./src/screens/user/inicio"


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Cadastro" screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="Cadastro"
              component={Cadastro}
            />

            <Stack.Screen
              name="Login"
              component={Login}
            />

            <Stack.Screen name="InicioUsuario" component={Inicio} />
          </Stack.Navigator>
        </NavigationContainer>
      </AuthProvider>

    </SafeAreaProvider>
  );
}
