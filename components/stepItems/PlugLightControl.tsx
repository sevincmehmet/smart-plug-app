import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import BlinkingIndicator from "../BlinkingIndicator";

type PlugLightControlProps = {
  handleContinue: () => void;
  handleBack: () => void;
};

const PlugLightControl: React.FC<PlugLightControlProps> = ({
  handleContinue,
  handleBack,
}) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "dark"];
  const [scale] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handleReportIssue = () => {
    // Sorun bildir sayfasına yönlendirme yapılabilir
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{
        flex: 1,
        backgroundColor: theme.background,
      }}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 24,
          paddingTop: 80,
          paddingBottom: 160,
          alignItems: "center",
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Işık Yanan Priz */}
        <BlinkingIndicator isActive={true} />

        {/* Başlık */}
        <Text
          style={{
            fontSize: 24,
            fontWeight: "700",
            color: theme.text,
            textAlign: "center",
            marginTop: 32,
            marginBottom: 12,
            fontFamily: "Urbanist",
          }}
        >
          Prizde Işık Var mı?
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
          Cihazın prize takılı ve üzerinde bir ışık yanıyor olmalı. Lütfen
          kontrol edin.
        </Text>
      </ScrollView>

      {/* "Evet, yanıyor" Butonu */}
      <Animated.View
        style={{
          position: "absolute",
          left: 20,
          right: 20,
          bottom: 55,
          transform: [{ scale }],
        }}
      >
        <Pressable
          style={{
            backgroundColor: theme.activeLight,
            paddingVertical: 16,
            borderRadius: 90,
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 4,
          }}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handleContinue}
        >
          <Text
            style={{
              color: "white",
              fontWeight: "700",
              fontSize: 16,
              fontFamily: "Urbanist",
            }}
          >
            Evet, Yanıyor
          </Text>
        </Pressable>
      </Animated.View>

      {/* "Sorunu Bildir" Link Buton */}
      <TouchableOpacity
        onPress={handleReportIssue}
        style={{
          position: "absolute",
          bottom: 20,
          left: 0,
          right: 0,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 14,
            color: theme.activeLight,
            textDecorationLine: "underline",
            fontFamily: "Urbanist",
          }}
        >
          Sorunu bildir
        </Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

export default PlugLightControl;

const styles = StyleSheet.create({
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

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff20",
  },
});
