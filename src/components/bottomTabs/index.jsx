import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./BottomTabsCSS.js";

const BLUE = "#2563EB";
const MUTED = "#94A3B8";

export default function BottomTabs({
  state,
  navigation,
  tabs,
}) {
  return (<View style={styles.tabBar}>
    {tabs.map((tab) => {
      const activeRoute = state.routes[state.index].name;
      const active = activeRoute === tab.route;

      return (
        <TouchableOpacity
          key={tab.route}
          style={styles.tabItem}
          activeOpacity={0.7}
          onPress={() => navigation.navigate(tab.route)}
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
