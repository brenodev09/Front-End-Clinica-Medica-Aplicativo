import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AppTabsAdmin from "./appTabsAdmin";
import CadastrarEspecialidade from "../screens/Admin/cadastrarEspecialidade";

const Stack = createNativeStackNavigator();

export default function AdminStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name="AdminTabs"
        component={AppTabsAdmin}
      />

      <Stack.Screen
        name="CadastrarEspecialidade"
        component={CadastrarEspecialidade}
      />
    </Stack.Navigator>
  );
}