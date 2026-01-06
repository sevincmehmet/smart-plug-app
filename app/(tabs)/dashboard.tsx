import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import resolveAssetSource from "react-native/Libraries/Image/resolveAssetSource";

import ParallaxScrollView from "@/components/ParallaxScrollView";
import { Colors } from "@/constants/Colors";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "@/constants/Screen-size";
import { initialDevices } from "@/constants/initialDevice";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useMqttClient } from "@/hooks/useMqttClient";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";

export default function TabTwoScreen() {
  const colorScheme = useColorScheme();
  const { publish, lastMessage } = useMqttClient();

  const theme = Colors[colorScheme ?? "dark"];
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const headerUri = useMemo(() => {
    const asset =
      colorScheme === "dark"
        ? require("@/assets/images/dark-room.jpg")
        : require("@/assets/images/gray-room.jpg");
    return resolveAssetSource(asset).uri;
  }, [colorScheme]);

  const totalCardRef = useRef(null);
  const [devices, setDevices] = useState(initialDevices);

  const handleDevicePress = (device: any) => {
    router.push({
      pathname: `/DeviceDetail/${device.id}`,
      params: {
        data: JSON.stringify(device),
      },
    });
  };

  useFocusEffect(
    useCallback(() => {
      if (totalCardRef.current) totalCardRef.current.fadeInUp(500);
    }, [])
  );

  useEffect(() => {
    if (lastMessage) {
      console.log("Son gelen mesaj 📩", lastMessage);
    }
  }, [lastMessage]);

  return (
    <ParallaxScrollView
      key={colorScheme}
      headerBackgroundColor={{ light: "#DDDDDD", dark: "#07263C" }}
      headerImage={
        <View style={styles.headerWrapper}>
          <Image
            source={{ uri: headerUri }}
            style={[
              styles.headerImage,
              { width: colorScheme === "dark" ? "100%" : "142%" },
            ]}
            contentFit="cover"
          />

          {/* Üst metin + butonlar */}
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

              <Pressable
                onPress={() => router.push("/AddDevice")}
                style={styles.iconButton}
              >
                <Feather name="plus" size={20} color="white" />
              </Pressable>
            </View>
          </View>
        </View>
      }
    >
      <View style={styles.container}>
        <View
          style={[
            styles.listContainer,
            {
              maxHeight: SCREEN_HEIGHT - (insets.top + 8 + 157 + insets.bottom),
            },
          ]}
        >
          <FlatList
            data={devices}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={{
              paddingHorizontal: 12,
              paddingBottom: 80,
            }}
            columnWrapperStyle={{
              justifyContent: "space-between",
              marginBottom: 16, // Kartlar arasında dikey boşluk
            }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.gridItem}
                onPress={() => handleDevicePress(item)}
              >
                <View
                  style={[
                    styles.card,
                    {
                      backgroundColor: theme.light,
                      shadowColor: colorScheme === "dark" ? "#000" : "#aaa",
                    },
                  ]}
                >
                  {/* Üst satır: Başlıklar ve > icon */}
                  <View style={styles.topRow}>
                    <View>
                      <Text style={[styles.deviceName, { color: theme.text }]}>
                        {item.name}
                      </Text>
                      <Text
                        style={[
                          styles.deviceDesc,
                          { color: theme.textSecondary },
                        ]}
                      >
                        {item.location}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={theme.textSecondary}
                    />
                  </View>

                  {/* Alt satır: ikon + switch */}
                  <View style={styles.bottomRow}>
                    <View
                      style={[
                        styles.iconContainer,
                        {
                          position: "relative",
                          bottom: item.isActive ? 1 : 0,
                          backgroundColor: item.isActive
                            ? theme.activeLight
                            : theme.inactiveLight,
                          shadowColor: theme.text,
                          shadowOffset: { width: 0, height: 1 },
                          shadowOpacity: item.isActive ? 0.3 : 0, // sadece aktifken gölge
                          shadowRadius: 4,
                          elevation: item.isActive ? 3 : 0, // Android için yine de ekleyebiliriz
                        },
                      ]}
                    >
                      <Ionicons
                        name={item.symbolName}
                        size={20}
                        color={item.isActive ? "white" : theme.inactive}
                      />
                     </View>

                    <Switch
                      value={item.isActive}
                      onValueChange={(val) => {
                        publish(`kontrol/priz_01`, val ? "ON" : "OFF");

                        setDevices((prev) =>
                          prev.map((d) =>
                            d.id === item.id ? { ...d, isActive: val } : d
                          )
                        );
                      }}
                      trackColor={{
                        false: theme.inactiveLight,
                        true: theme.activeLight,
                      }}
                      thumbColor={item.isActive ? theme.active : theme.inactive}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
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

  container: {
    flex: 1,
    alignItems: "center",
  },
  totalCard: {
    width: SCREEN_WIDTH * 0.96,
    paddingHorizontal: 16,
    borderRadius: 35,
    flexDirection: "column",
    alignItems: "center",
    marginTop: 8,
  },
  listContainer: {
    width: SCREEN_WIDTH,
    borderTopStartRadius: 35,
    borderTopEndRadius: 35,
    overflow: "hidden",
  },

  cardBorder: {
    borderBottomWidth: 1,
  },

  voltageContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
  },
  voltageValue: {
    fontSize: 40,
    fontWeight: "300",
  },
  voltageUnit: {
    fontSize: 10,
    bottom: 6,
  },
  listTitle: {
    fontWeight: "600",
    fontSize: 18,
    paddingTop: 24,
    paddingBottom: 8,
    marginLeft: 32,
  },

  gridItem: {
    width: "48%",
  },

  card: {
    width: "100%",
    padding: 12,
    borderRadius: 14,
    gap: 16,

    // Shadow for both iOS & Android
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3, // Android shadow
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 4,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  deviceName: {
    fontSize: 15,
    fontWeight: "600",
  },

  deviceDesc: {
    fontSize: 12,
    marginTop: 2,
  },

  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
