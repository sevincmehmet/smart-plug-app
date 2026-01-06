import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useNavigation } from "@react-navigation/native";
import * as Location from "expo-location";
import LottieView from "lottie-react-native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type LocationPermissionProps = {
  handleContinue: () => void;
  handleBack: () => void;
};

const LocationPermission: React.FC<LocationPermissionProps> = ({
  handleContinue,
  handleBack,
}) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "dark"];

  const [permissionStatus, setPermissionStatus] = useState<
    "granted" | "denied" | "undetermined"
  >("undetermined");
  const [checking, setChecking] = useState(true);
  const [scale] = useState(new Animated.Value(1));

  useEffect(() => {
    checkPermission();
  }, []);

  const checkPermission = async () => {
    setChecking(true);
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      setPermissionStatus(status);
      if (status === "granted") {
        onGranted();
      }
    } catch (e) {
      console.error("Konum kontrolü sırasında hata:", e);
    } finally {
      setChecking(false);
    }
  };

  const requestPermission = async () => {
    try {
      const { status, canAskAgain } =
        await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);

      if (status === "granted") {
        onGranted();
      } else if (!canAskAgain) {
        Alert.alert(
          "Konum İzni Reddedildi",
          "Lütfen ayarlardan konum iznini manuel olarak verin.",
          [
            {
              text: "Ayarları Aç",
              onPress: () => Linking.openSettings(),
            },
            { text: "İptal", style: "cancel" },
          ]
        );
      }
    } catch (e) {
      console.error("Konum izni istenirken hata:", e);
    }
  };

  const onGranted = () => {
    setTimeout(() => {
      handleContinue();
    }, 3000);
  };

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

  if (checking) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.active} />
        <Text style={[styles.infoText, { color: theme.text }]}>
          İzin durumu kontrol ediliyor...
        </Text>
      </View>
    );
  }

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
          source={require("../../assets/location-animation.json")}
          loop
          autoPlay
          speed={1}
          style={{ width: 220, height: 220 }}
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
          Konum Gerekli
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
          Taramak, cihazınıza bağlanmak ve doğru gün doğumu/batımı zamanlarını
          almak için lütfen konum izni verin. Kurulumdan sonra devre dışı
          bırakabilirsiniz.
        </Text>
      </ScrollView>

      {permissionStatus !== "granted" && (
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
            onPress={requestPermission}
          >
            <Text
              style={{
                color: "white",
                fontWeight: "700",
                fontSize: 16,
                fontFamily: "Urbanist",
              }}
            >
              Konum İzni Ver
            </Text>
          </Pressable>
        </Animated.View>
      )}
    </KeyboardAvoidingView>
  );
};

export default LocationPermission;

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
    marginRight: 42,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff20",
  },
  infoText: {
    fontSize: 16,
    textAlign: "center",
    fontFamily: "UrbanistItalic",
    marginBottom: 16,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
});
