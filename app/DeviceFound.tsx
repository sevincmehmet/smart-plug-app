import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useRouter } from "expo-router";
import LottieView from "lottie-react-native";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const DeviceFound = () => {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "dark"];
  const insets = useSafeAreaInsets();

  const handleContinue = () => {
    router.push("/AddDevice?localStep=3");
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 24,
          paddingTop: 80,
          paddingBottom: 160,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Animasyon */}
        <LottieView
          source={require("../assets/device-animation.json")}
          autoPlay
          loop={false}
          style={{ width: 300, height: 300 }}
        />

        {/* Başlık */}
        <Text
          style={{
            fontSize: 24,
            fontWeight: "700",
            color: theme.text,
            textAlign: "center",
            marginTop: 24,
            marginBottom: 12,
            fontFamily: "Urbanist",
          }}
        >
          Cihaz Bulundu
        </Text>

        {/* Açıklama */}
        <Text
          style={{
            fontSize: 16,
            color: theme.text,
            textAlign: "center",
            lineHeight: 24,
            fontFamily: "UrbanistItalic",
          }}
        >
          Cihaz başarıyla algılandı. Şimdi cihazımızı sisteme ekleyelim.
        </Text>
      </ScrollView>

      {/* Devam Et Butonu */}
      <View
        style={{
          position: "absolute",
          left: 20,
          right: 20,
          bottom: 10 + insets.bottom,
        }}
      >
        <Pressable
          onPress={handleContinue}
          style={{
            backgroundColor: theme.activeLight,
            paddingVertical: 16,
            borderRadius: 90,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 4,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: "white",
              fontFamily: "Urbanist",
            }}
          >
            Devam Et
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default DeviceFound;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
