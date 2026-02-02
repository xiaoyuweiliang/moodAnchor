import React from "react";
import { View, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMoodAnchor } from "@/context/MoodAnchorContext";
import { Colors } from "@/styles/colors";

export default function TabHeader() {
  const router = useRouter();
  const { openSettings } = useMoodAnchor();

  const handlePress = () => {
    openSettings();
    router.push("/flow");
  };

  return (
    <View style={styles.header}>
      <View style={{ width: 40 }} />
      <Pressable style={styles.settingsBtn} onPress={handlePress}>
        <Ionicons name="settings-outline" size={20} color={Colors.textLight} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.8)",
    borderWidth: 1,
    borderColor: Colors.stone[200],
    justifyContent: "center",
    alignItems: "center",
  },
});

