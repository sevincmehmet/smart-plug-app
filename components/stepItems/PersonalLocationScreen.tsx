import { Colors } from "@/constants/Colors";
import { personnelLocationArray } from "@/constants/personalLocationOptions";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
type PersonalLocationScreenProps = {
  handleContinue: () => void;
  handleBack: () => void;
};

const PersonalLocationScreen: React.FC<PersonalLocationScreenProps> = ({
  handleContinue,
  handleBack,
}) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const insets = useSafeAreaInsets();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const router = useRouter();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{
        flex: 1,
        backgroundColor: theme.background,
        marginBottom: 10,

        paddingVertical: 10,
        paddingHorizontal: 18,
      }}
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
          <Ionicons name="location-outline" size={48} color={"#fff"} />
        </View>
        <Text style={[styles.title, { color: theme.text }]}>
          Cihazın nerede kullanılacak?
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {personnelLocationArray.map(({ id, label }) => {
          const isSelected = selectedId === id;
          return (
            <TouchableOpacity
              key={id}
              onPress={() => setSelectedId(id)}
              style={[
                styles.option,
                isSelected && styles.optionSelected,
                !isSelected
                  ? {
                      backgroundColor: theme.light,
                      borderColor: theme.borderColor,
                    }
                  : {
                      backgroundColor: theme.active,
                      borderColor: theme.activeLight,
                    },
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: theme.textSecondary },
                  isSelected && styles.optionTextSelected,
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {selectedId && (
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
      )}
    </KeyboardAvoidingView>
  );
};
export default PersonalLocationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 24,
    backgroundColor: "#fff",
  },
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
    marginVertical: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 16,
    color: "#1f2937",
  },
  scrollContent: {
    paddingBottom: 24,
  },
  option: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: "#f3f4f6",
    borderWidth: 1,
    borderColor: "#d1d5db",
    marginBottom: 12,
  },
  optionSelected: {
    backgroundColor: "#4f46e5",
    borderColor: "#4f46e5",
  },
  optionText: {
    fontSize: 16,
    textAlign: "center",
    color: "#1f2937",
  },
  optionTextSelected: {
    color: "#fff",
  },
  button: {
    marginTop: 32,
    backgroundColor: "#4f46e5",
    paddingVertical: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
});
