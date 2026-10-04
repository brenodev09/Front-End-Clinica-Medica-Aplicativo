
import React from "react";

import { View, Text, TouchableOpacity } from "react-native";
import styles from "./BottomTabsCSS.js"
import {
  Home as HomeIcon,
  CalendarDays,
  Users,
  User,
} from "lucide-react-native";

const BLUE = "#2563EB";

const MUTED = "#94A3B8";

const TABS = [
  {
    label: "Início",
    Icon: HomeIcon,
    route: "Inicio",
  },
  {
    label: "Consultas",
    Icon: CalendarDays,
    route: "Consultas",
  },
  {
    label: "Médicos",
    Icon: Users,
    route: "Medicos",
  },
  {
    label: "Perfil",
    Icon: User,
    route: "Perfil",
  },
];

export default function BottomTabs({
  state,
  navigation,

}) {
  return (
    <View style={styles.tabBar}>
      {TABS.map((tab, index) => {
        const activeRoute = state.routes[state.index].name;
        const active = activeRoute === tab.route;
        
        return (
          <TouchableOpacity
            key={tab.route}
            style={styles.tabItem}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate(tab.route)
            }
          >
            <View
              style={[
                styles.tabIconWrap,
                active && styles.tabIconWrapActive,
              ]}
            >
              <tab.Icon
                size={22}
                color={active ? BLUE : MUTED}
              />
            </View>

            <Text
              style={[
                styles.tabLabel,
                active && styles.tabLabelActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}