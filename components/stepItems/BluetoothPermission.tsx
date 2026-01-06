import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import * as IntentLauncher from "expo-intent-launcher";
import { useRouter } from "expo-router";
import LottieView from "lottie-react-native";
import { useState } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type BluetoothPermissionProps = {
  handleContinue: () => void;
  handleBack: () => void;
};

const BluetoothPermission: React.FC<BluetoothPermissionProps> = ({
  handleContinue,
  handleBack,
}) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "dark"];
  const [scale] = useState(new Animated.Value(1));
  const [hasReturnedFromSettings, setHasReturnedFromSettings] = useState(false);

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

  const handleAction = async () => {
    if (!hasReturnedFromSettings) {
      // Bluetooth ayarlarını aç
      if (Platform.OS === "ios") {
        await Linking.openURL("App-Prefs:Bluetooth");
      } else {
        await IntentLauncher.startActivityAsync(
          IntentLauncher.ActivityAction.BLUETOOTH_SETTINGS
        );
      }
      setTimeout(() => setHasReturnedFromSettings(true), 500); // Geri gelirse buton değişsin
    } else {
      // Devam et
      handleContinue();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{
        flex: 1,
        backgroundColor: theme.background,
        marginBottom: 10,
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
        <LottieView
          source={require("../../assets/bluetooth-animation.json")}
          loop
          autoPlay
          speed={1}
          style={{ width: 220, height: 220 }}
          //   ref={animationRef}
        />

        <Text
          style={{
            fontSize: 24,
            fontWeight: "700",
            color: theme.text,
            textAlign: "center",
            marginBottom: 16,
            fontFamily: "Urbanist",
          }}
        >
          Bluetooth Gerekiyor
        </Text>

        <Text
          style={{
            fontSize: 16,
            color: theme.text,
            textAlign: "center",
            lineHeight: 24,
            fontFamily: "UrbanistItalic",
          }}
        >
          Uygulamanın cihazla eşleşebilmesi için Bluetooth’un açık olması
          gerekiyor. Bu işlem yalnızca cihazı ilk kurarken istenir.
        </Text>
      </ScrollView>

      <Animated.View
        style={{
          position: "absolute",
          left: 20,
          right: 20,
          bottom: 10,
          transform: [{ scale }],
        }}
      >
        <Pressable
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
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handleAction}
        >
          <Text
            style={{
              color: "white",
              fontWeight: "700",
              fontSize: 16,
              fontFamily: "Urbanist",
            }}
          >
            {hasReturnedFromSettings ? "Devam Et" : "Bluetooth Ayarlarını Aç"}
          </Text>
        </Pressable>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

export default BluetoothPermission;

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
