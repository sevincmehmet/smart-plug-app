import { availableIcons } from "@/constants/availableIcons";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
type SelectIconScreenProps = {
  handleContinue: () => void;
  handleBack: () => void;
};

const SelectIconScreen: React.FC<SelectIconScreenProps> = ({
  handleContinue,
  handleBack,
}) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const insets = useSafeAreaInsets();
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const router = useRouter();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{
        flex: 1,
        backgroundColor: theme.background,
        marginBottom: 20,
        paddingHorizontal: 18,
      }}
    >
      <View style={styles.iconWrapper}>
        <View
          style={{
            marginTop: 50,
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
          <Ionicons name="apps-outline" size={48} color={"#fff"} />
        </View>{" "}
        <Text style={[styles.title, { color: theme.text }]}>Sembol Seç</Text>
      </View>
      <ScrollView contentContainerStyle={styles.iconGrid}>
        {availableIcons.map((iconName) => {
          const isSelected = selectedIcon === iconName;
          return (
            <TouchableOpacity
              key={iconName}
              onPress={() => setSelectedIcon(iconName)}
              style={[
                styles.iconBox,
                isSelected && styles.iconBoxSelected,
                isSelected
                  ? {
                      backgroundColor: theme.active,
                      borderColor: theme.activeLight,
                    }
                  : {
                      backgroundColor: theme.light,
                      borderColor: theme.borderColor,
                    },
              ]}
            >
              <Ionicons
                name={iconName}
                size={28}
                color={isSelected ? "white" : theme.textSecondary}
              />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      {selectedIcon && (
        <TouchableOpacity
          onPress={() => {
            console.log("Kaydet");
            // yönlendirme yapılabilir
          }}
          disabled={!selectedIcon}
          style={[styles.button, { backgroundColor: theme.activeLight }]}
        >
          <Text style={styles.buttonText}>Devam Et</Text>
        </TouchableOpacity>
      )}
    </KeyboardAvoidingView>
  );
};
export default SelectIconScreen;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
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
  iconGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "center",
  },
  iconBox: {
    width: "22%",
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 2,
  },
  iconBoxSelected: {
    backgroundColor: "#4f46e5",
  },
  button: {
    marginTop: 32,
    paddingVertical: 16,
    borderRadius: 90,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
});
