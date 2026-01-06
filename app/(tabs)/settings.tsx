import { Feather, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import resolveAssetSource from "react-native/Libraries/Image/resolveAssetSource";

export default function TabTwoScreen() {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();

  const headerUri = useMemo(() => {
    const asset =
      colorScheme === "dark"
        ? require("@/assets/images/dark-room.jpg")
        : require("@/assets/images/gray-room.jpg");

    return resolveAssetSource(asset).uri;
  }, [colorScheme]);

  return (
    <ParallaxScrollView
      key={colorScheme}
      headerBackgroundColor={{ light: "#DDDDDD", dark: "#07263C" }}
      headerImage={
        <View style={styles.headerWrapper}>
          <Image
            key={colorScheme}
            source={{ uri: headerUri }}
            style={[
              styles.headerImage,
              { width: colorScheme === "dark" ? "100%" : "142%" },
            ]}
            contentFit="cover"
          />

          {/* ÜSTTEKİ BUTON VE YAZI */}
          <View style={[styles.overlayContent, { top: insets.top }]}>
            <Text
              style={[
                styles.hiText,
                colorScheme === "dark"
                  ? { top: "45%", left: 150 }
                  : { top: "40%", left: 150 },
              ]}
            >
              Merhaba, admin
            </Text>

            <View style={styles.iconButtonsContainer}>
              <Pressable style={styles.iconButton}>
                <MaterialIcons name="mail-outline" size={18} color="white" />
              </Pressable>

              <Pressable style={styles.iconButton}>
                <Feather name="plus" size={20} color="white" />
              </Pressable>
            </View>
          </View>
        </View>
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Settings</ThemedText>
      </ThemedView>
      <ThemedText>
        This app includes example code to help you get started.
      </ThemedText>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    position: "relative",
    width: "100%",
    height: 250,
  },

  headerImage: {
    height: "100%",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },

  overlayContent: {
    position: "absolute",
    width: "100%",
    height: "100%",
    paddingHorizontal: 16,
    justifyContent: "flex-end",
  },

  hiText: {
    position: "absolute",
    color: "white",
    fontSize: 24,
    fontWeight: "600",
    fontFamily: "SpaceMono",
  },

  iconButtonsContainer: {
    flexDirection: "row",
    gap: 12,
    position: "absolute",
    top: 12,
    right: 16,
  },

  iconButton: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 999,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },

  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
