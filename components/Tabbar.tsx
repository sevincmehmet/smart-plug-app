import { Colors } from "@/constants/Colors";
import { SCREEN_WIDTH } from "@/constants/Screen-size";

import { AntDesign, Feather } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import type { BottomTabNavigationEventMap } from "@react-navigation/bottom-tabs";
import {
  NavigationHelpers,
  ParamListBase,
  TabNavigationState,
} from "@react-navigation/native";
import { useRouter } from "expo-router";
import {
  StyleSheet,
  TouchableHighlight,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { JSX } from "react/jsx-runtime";

type Props = {
  state: TabNavigationState<ParamListBase>;
  descriptors: any;
  navigation: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>;
};

// ------------------------------
// Iconlar
type IconProps = { color?: string };

const icons: Record<string, (props: IconProps) => JSX.Element> = {
  dashboard: (props) => <AntDesign name="home" size={20} {...props} />,
  expolore: (props) => (
    <Ionicons name="pie-chart-outline" size={20} {...props} />
  ),
  index: (props) => <AntDesign name="home" size={20} {...props} />,
  settings: (props) => <Feather name="settings" size={20} {...props} />,
  explore: (props) => <Feather name="shopping-cart" size={20} {...props} />,
};

const Tabbar = ({ state, descriptors, navigation }: Props) => {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const insets = useSafeAreaInsets();

  const visibleRoutes = state.routes.filter(
    (r) => !["_sitemap", "+not-found", "add"].includes(r.name)
  );

  const leftRoutes = visibleRoutes.slice(0, 2);
  const rightRoutes = visibleRoutes.slice(2);

  return (
    <View
      style={{
        position: "absolute",
        bottom: insets.bottom + 10,
        width: SCREEN_WIDTH,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Ortadaki + Butonu */}
      <TouchableHighlight
        style={[styles.fabButton, { backgroundColor: theme.activeLight }]}
        onPress={() => router.push("/AddDevice")}
        underlayColor={theme.activeLight}
      >
        <AntDesign name="plus" size={28} color={"white"} />
      </TouchableHighlight>

      {/* Alt Tab Menü */}
      <View style={styles.tabbar}>
        <View
          style={[
            styles.tabbarSide,
            {
              backgroundColor: theme.darkColor,
              borderTopLeftRadius: 300,
              borderBottomLeftRadius: 300,
              borderTopRightRadius: 140,
            },
          ]}
        >
          {leftRoutes.map((route) =>
            renderTabItem(route, state, descriptors, navigation, theme)
          )}
        </View>

        <View
          style={[
            styles.tabbarSide,
            {
              backgroundColor: theme.darkColor,
              borderTopRightRadius: 300,
              borderBottomRightRadius: 300,
              borderTopLeftRadius: 140,
              justifyContent: "flex-end",
            },
          ]}
        >
          {rightRoutes.map((route) =>
            renderTabItem(route, state, descriptors, navigation, theme)
          )}
        </View>
      </View>
    </View>
  );
};

// ------------------------------
// Tekil Tab Item render
function renderTabItem(
  route: any,
  state: any,
  descriptors: any,
  navigation: any,
  theme: any
) {
  const { options } = descriptors[route.key];
  const index = state.routes.findIndex((r: any) => r.key === route.key);
  const isFocused = state.index === index;

  const onPress = () => {
    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });
    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(route.name, route.params);
    }
  };

  return (
    <TouchableOpacity
      key={route.name}
      onPress={onPress}
      style={[
        styles.tabbarItem,
        {
          backgroundColor: isFocused ? theme.activeLight : theme.semiDarkColor,
        },
      ]}
    >
      {icons[route.name]?.({
        color: isFocused ? "#fff" : theme.textSecondary,
      })}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tabbar: {
    width: SCREEN_WIDTH * 0.86,
    flexDirection: "row",
    height: 60,
    borderRadius: 999,
    overflow: "hidden",
  },
  tabbarSide: {
    width: SCREEN_WIDTH * 0.43,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 10,
  },
  tabbarItem: {
    width: 46,
    height: 46,
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
  },
  fabButton: {
    position: "absolute",
    top: -10,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});

export default Tabbar;
