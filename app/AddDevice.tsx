import BluetoothPermission from "@/components/stepItems/BluetoothPermission";
import DeviceFound from "@/components/stepItems/DeviceFound";
import DeviceName from "@/components/stepItems/DeviceName";
import LocationPermission from "@/components/stepItems/LocationPermission";
import PersonalLocationScreen from "@/components/stepItems/PersonalLocationScreen";
import PlugLightControl from "@/components/stepItems/PlugLightControl";
import SelectIconScreen from "@/components/stepItems/SelectIconScreen";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const TOTAL_STEPS = 6; // 3 cihazı bul + 3 cihazı kaydet
const SCREEN_WIDTH = Dimensions.get("window").width;

const AddDevice = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "dark"];

  const [step, setStep] = useState(0);
  const [prevStep, setPrevStep] = useState(0);
  const [currentComponent, setCurrentComponent] =
    useState<React.ReactNode>(null);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(
    new Animated.Value((1 / TOTAL_STEPS) * 100)
  ).current;

  const animateStep = (isBack: boolean) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: isBack ? SCREEN_WIDTH : -SCREEN_WIDTH,
        duration: 150,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
      setCurrentComponent(getComponentForStep(step));

      fadeAnim.setValue(0);
      slideAnim.setValue(isBack ? -SCREEN_WIDTH : SCREEN_WIDTH);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start();
    });

    Animated.timing(progressAnim, {
      toValue: ((step + 1) / TOTAL_STEPS) * 100,
      duration: 400,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  };

  useEffect(() => {
    const isBack = step < prevStep;
    animateStep(isBack);
    setPrevStep(step);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const handleContinue = () => {
    if (step < TOTAL_STEPS - 1) {
      if (step === 2) {
        setStep(2.5);
      } else if (step === 2.5) {
        setStep(3);
      } else {
        setStep((prev) => prev + 1);
      }
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    } else {
      router.back();
    }
  };

  useEffect(() => {
    setCurrentComponent(getComponentForStep(step));
  }, []);

  const getComponentForStep = (step: number) => {
    // 0–2: Cihazı Bul
    // 3–5: Cihazı Kaydet
    switch (step) {
      case 0:
        return (
          <PlugLightControl
            handleContinue={handleContinue}
            handleBack={handleBack}
          />
        );
      case 1:
        return (
          <BluetoothPermission
            handleContinue={handleContinue}
            handleBack={handleBack}
          />
        );
      case 2:
        return (
          <LocationPermission
            handleContinue={handleContinue}
            handleBack={handleBack}
          />
        );
      case 2.5:
        return (
          <DeviceFound
            handleContinue={handleContinue}
            handleBack={handleBack}
          />
        );
      case 3:
        return (
          <DeviceName handleContinue={handleContinue} handleBack={handleBack} />
        );
      case 4:
        return (
          <PersonalLocationScreen
            handleContinue={handleContinue}
            handleBack={handleBack}
          />
        );

      case 5:
        return (
          <SelectIconScreen
            handleContinue={handleContinue}
            handleBack={handleBack}
          />
        );
      default:
        return null;
    }
  };

  const getTitle = () => {
    return step <= 2 ? "Cihazı Bul" : "Cihazı Kaydet";
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{
        flex: 1,
        backgroundColor: theme.background,
        marginBottom: insets.bottom,
        marginTop: insets.top,
        paddingTop: 10,
      }}
    >
      {/* Header */}
      {step !== 2.5 && (
        <View style={styles.header}>
          <Pressable
            onPress={handleBack}
            style={[styles.backButton, { borderColor: theme.activeLight }]}
          >
            <Ionicons name="chevron-back" size={26} color={theme.activeLight} />
          </Pressable>
          <View style={styles.headerTitleContainer}>
            <Animated.Text
              style={{
                color: theme.text,
                fontSize: 24,
                fontWeight: "600",
              }}
            >
              {getTitle()}
            </Animated.Text>
          </View>
        </View>
      )}

      {/* Progress Bar */}
      {step !== 2.5 && (
        <View style={styles.progressBarWrapper}>
          <Animated.View
            style={[
              styles.progressBar,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: ["0%", "100%"],
                }),
                backgroundColor: theme.activeLight,
              },
            ]}
          />
        </View>
      )}
      {/* Content */}
      <Animated.View
        style={{
          flex: 1,
          opacity: fadeAnim,
          transform: [{ translateX: slideAnim }],
        }}
      >
        {currentComponent}
      </Animated.View>
    </KeyboardAvoidingView>
  );
};
export default AddDevice;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 16,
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
  progressBarWrapper: {
    height: 4,
    backgroundColor: "#ffffff10",
    marginHorizontal: 20,
    borderRadius: 2,
    overflow: "hidden",
    marginBottom: 10,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
  },
});
