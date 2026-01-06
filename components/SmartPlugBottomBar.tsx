import { Colors } from "@/constants/Colors";
import { SCREEN_WIDTH } from "@/constants/Screen-size";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

type Props = {
  isOn: boolean;
  toggle: () => void;
};

const SmartPlugBottomBar: React.FC<Props> = ({ isOn, toggle }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <View
      style={{
        position: "absolute",
        bottom: 10,
        width: SCREEN_WIDTH,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Ortadaki Güç Butonu */}
      {/* <TouchableOpacity
        style={[
          styles.fabButton,
          { backgroundColor: isOn ? theme.activeLight : theme.semiDarkColor },
        ]}
        onPress={toggle}
        activeOpacity={0.8}
      >
        <Ionicons name="power-outline" size={28} color={"white"} />
      </TouchableOpacity> */}

      {/* Alt Bar */}
      <View style={styles.tabbar}>
        {/* Sol */}
        <View
          style={[
            styles.tabbarSide,
            {
              backgroundColor: theme.darkColor,
              borderRadius: 300,
            },
          ]}
        >
          <IconItem icon="airplane-outline" />
          <IconItem icon="timer-outline" />
          <IconItem icon="calendar-outline" />
        </View>
        {/* Sağ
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
          <IconItem icon="help-circle-outline" />
        </View> */}
      </View>
    </View>
  );
};

const IconItem = ({ icon }: { icon: any }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <TouchableOpacity
      style={[
        styles.tabbarItem,
        {
          backgroundColor: theme.semiDarkColor,
        },
      ]}
      onPress={() => {
        console.log(`${icon} tıklandı`);
      }}
    >
      <Ionicons name={icon} size={20} color={theme.textSecondary} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  tabbar: {
    width: SCREEN_WIDTH * 0.86,
    flexDirection: "row",
    justifyContent: "center",
    height: 60,
    borderRadius: 999,
    overflow: "hidden",
  },
  tabbarSide: {
    width: SCREEN_WIDTH * 0.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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

export default SmartPlugBottomBar;
