import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type DeviceNameProps = {
  handleContinue: () => void;
  handleBack: () => void;
};

const DeviceName: React.FC<DeviceNameProps> = ({
  handleContinue,
  handleBack,
}) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const insets = useSafeAreaInsets();
  const [deviceName, setDeviceName] = useState("");
  const router = useRouter();

  return (
    <View
      style={[
        styles.container,
        {
          marginBottom: insets.bottom + 80,
          backgroundColor: theme.background,
        },
      ]}
    >
      <View style={styles.iconWrapper}>
        <View
          style={{
            backgroundColor: theme.active,
            borderRadius: 50,
            width: 100,
            height: 100,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 6,
            borderColor: theme.activeLight,
          }}
        >
          <Ionicons name="cube-outline" size={48} color="#fff" />
        </View>
        <Text style={[styles.title, { color: theme.text }]}>
          Cihazınıza Bir İsim Verin
        </Text>
      </View>
      <TextInput
        value={deviceName}
        onChangeText={setDeviceName}
        placeholder="Örn: Kahve Makinesi"
        placeholderTextColor="#aaa"
        style={[
          styles.input,
          {
            backgroundColor: theme.light,
            borderColor: theme.borderColor,
            color: theme.text,
          },
        ]}
      />

      <Pressable
        onPress={handleContinue}
        disabled={!deviceName.trim()}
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
          opacity: !deviceName.trim() ? 0.5 : 1,
          marginTop: 40,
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
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  iconWrapper: {
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 16,
    color: "#1f2937",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
});

export default DeviceName;
