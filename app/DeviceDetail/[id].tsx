import SmartPlugBottomBar from "@/components/SmartPlugBottomBar";
import { Colors } from "@/constants/Colors";
import { useMqttClient } from "@/hooks/useMqttClient";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import LottieView from "lottie-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function SmartPlugScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const insets = useSafeAreaInsets();
  const { publish, lastMessage } = useMqttClient();
  const { data } = useLocalSearchParams<{ data: string }>();
  const parsedData = JSON.parse(data || "{}");

  const [isActive, setIsActive] = useState(parsedData.isActive || false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const animationRef = useRef<LottieView>(null);

  const togglePower = () => {
    publish(`kontrol/priz_01`, isActive ? "OFF" : "ON");

    if (animationRef.current) {
      if (!isActive) {
        animationRef.current.play(0, 55);
      } else {
        animationRef.current.play(100, 150);
      }
    }

    setIsActive(!isActive);
  };

  useEffect(() => {
    if (lastMessage) {
      console.log("Son gelen mesaj 📩", lastMessage);
    }
  }, [lastMessage]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
          paddingTop: insets.top + 12,
          marginBottom: insets.bottom,
        },
      ]}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.backButton, { borderColor: theme.activeLight }]}
        >
          <Ionicons name="chevron-back" size={26} color={theme.activeLight} />
        </Pressable>

        <View style={styles.headerTitleContainer}>
          <Animated.Text
            style={[
              {
                color: theme.text,
                fontSize: 24,
                fontWeight: "600",
              },
            ]}
          >
            {parsedData.name || "Cihaz"}
          </Animated.Text>
        </View>
      </View>

      {/* ORTA KISIM */}
      <View style={styles.mainContent}>
        <View style={styles.socketContainer}>
          <View
            style={[
              styles.socket,
              {
                backgroundColor:
                  colorScheme === "dark" ? theme.greyColor : theme.light,
              },
            ]}
          >
            <View
              style={[
                styles.innerRing,
                {
                  borderColor: isActive ? theme.active : "rgba(0,0,0,0.7)",
                },
              ]}
            ></View>
            <View
              style={[
                styles.middleRing,
                {
                  backgroundColor: isActive
                    ? colorScheme === "dark"
                      ? theme.background
                      : theme.active
                    : colorScheme === "dark"
                    ? "#6C665E"
                    : "#ddd",
                },
              ]}
            >
              <View style={{ position: "relative", zIndex: 99 }}>
                {isActive && (
                  <Ionicons
                    name={parsedData.symbolName}
                    size={40}
                    color={
                      colorScheme === "dark"
                        ? theme.activeLight
                        : theme.activeLight
                    }
                  />
                )}
              </View>
            </View>
            {!isActive && <View style={[styles.hole, styles.leftHole]} />}
            {!isActive && <View style={[styles.hole, styles.rightHole]} />}
            {!isActive && <View style={styles.bolt}></View>}
          </View>
        </View>
      </View>

      {/* ALT - GÜÇ BUTONU ve ANİMASYON */}
      <View style={[styles.footer, {}]}>
        {isActive && (
          <LottieView
            source={require("../../assets/active-animation.json")}
            loop
            autoPlay
            speed={1}
            style={styles.lottie}
            ref={animationRef}
          />
        )}

        <Pressable
          onPressIn={() =>
            Animated.spring(scaleAnim, {
              toValue: 0.94,
              useNativeDriver: true,
            }).start()
          }
          onPressOut={() =>
            Animated.spring(scaleAnim, {
              toValue: 1,
              useNativeDriver: true,
            }).start()
          }
          onPress={togglePower}
          style={styles.powerButtonContainer}
        >
          <Animated.View
            style={[
              styles.powerButton,
              {
                backgroundColor: isActive
                  ? theme.activeLight
                  : theme.inactiveLight,
                transform: [{ scale: scaleAnim }],
                shadowColor: isActive ? theme.active : theme.inactive,
              },
            ]}
          >
            <Ionicons
              name="power"
              size={34}
              color={isActive ? theme.active : theme.inactive}
            />
          </Animated.View>
        </Pressable>
      </View>

      {/* TABBAR */}
      <SmartPlugBottomBar isActive={isActive} togglePower={togglePower} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 16,
    position: "relative",
    zIndex: 2,
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
    marginRight: 42, // backButton ile hizalama
  },
  mainContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  powerButtonContainer: {
    position: "relative",
    bottom: 35,
    alignSelf: "center",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff20",
  },
  card: {
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
  },
  deviceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  symbolBox: {
    padding: 14,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  deviceName: {
    fontSize: 21,
    fontWeight: "700",
    marginBottom: 4,
  },
  deviceLocation: {
    fontSize: 14,
    fontWeight: "400",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  timeBox: {
    flex: 1,
    alignItems: "center",
  },
  timeLabel: {
    fontSize: 13,
  },
  timeValue: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
    marginBottom: 16,
  },
  actionCard: {
    flex: 1,
    marginHorizontal: 6,
    alignItems: "center",
    borderRadius: 14,
    paddingVertical: 14,
    elevation: 2,
  },
  actionText: {
    fontSize: 13,
    marginTop: 6,
    fontWeight: "500",
  },
  footer: {
    position: "relative",
    width: SCREEN_WIDTH,
    paddingBottom: 120,
    paddingTop: 80,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  lottie: {
    position: "absolute",
    left: 0,
    bottom: 35,
    width: SCREEN_WIDTH * 1,
    height: 300,
  },
  powerButton: {
    width: 60,
    height: 60,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
  },
  socketContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  socket: {
    width: 230,
    height: 230,
    borderRadius: 30,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },
  innerRing: {
    width: "60%",
    height: "60%",
    borderRadius: 15,
    position: "absolute",
    top: "20%",
    left: "20%",
    borderWidth: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  middleRing: {
    width: "46%",
    height: "46%",
    borderRadius: 100,
    position: "absolute",
    top: "27%",
    left: "27%",
    backgroundColor: "#ddd",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  hole: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#111",
    position: "absolute",
    top: "46%",
  },
  leftHole: {
    left: "36%",
  },
  rightHole: {
    right: "36%",
  },
  bolt: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#eee",
    position: "absolute",
    top: "46%",
    left: "46%",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.5)",
  },
  indicator: {
    position: "absolute",
    top: 18,
    left: 18,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#333",
  },
});
