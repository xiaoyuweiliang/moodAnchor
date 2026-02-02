import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useMoodAnchor } from "@/context/MoodAnchorContext";
import { MOODS } from "@/constants";
import { MoodType } from "@/types";
import { Colors } from "@/styles/colors";
import Animated, { FadeInDown } from "react-native-reanimated";
import TabHeader from "@/components/TabHeader";

function getMoodIconName(type: MoodType): keyof typeof Ionicons.glyphMap {
  switch (type) {
    case MoodType.GROUNDING:
      return "earth";
    case MoodType.SOFTNESS:
      return "flower";
    case MoodType.CONNECTION:
      return "heart";
    case MoodType.RELEASE:
      return "leaf";
    case MoodType.COURAGE:
      return "sunny";
    default:
      return "sparkles";
  }
}

export default function ToolsTab() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { handleToolSelect } = useMoodAnchor();

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 16 },
      ]}
    >
      <TabHeader />
      <Text style={styles.label}>Sandbox</Text>
      <Text style={styles.title}>Decompression Gadgets.</Text>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      >
        {MOODS.map((mood) => (
          <Pressable
            key={mood.type}
            style={styles.toolCard}
            onPress={() => {
              handleToolSelect(mood);
              router.push("/flow");
            }}
          >
            <View
              style={[styles.iconWrap, { backgroundColor: mood.color + "40" }]}
            >
              <Ionicons
                name={getMoodIconName(mood.type)}
                size={24}
                color={mood.textColor}
              />
            </View>
            <View>
              <Text style={styles.toolTitle}>{mood.label}</Text>
              <Text style={styles.toolSub}>Interact</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    color: Colors.textMuted,
    marginBottom: 12,
    textTransform: "uppercase",
    paddingHorizontal: 20,

  },
  title: {
    fontSize: 36,
    fontFamily: "CormorantGaramond",
    color: Colors.text,
    marginBottom: 24,
    paddingHorizontal: 20,

  },
  scroll: { flex: 1,
    paddingHorizontal: 20,
    
   },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 16, paddingBottom: 24 },
  toolCard: {
    width: "47%",
    height: 200,
    aspectRatio: 1,
    backgroundColor: Colors.white,
    justifyContent: "space-between",
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.stone[100],
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  toolTitle: {
    fontSize: 18,
    fontFamily: "CormorantGaramond",
    color: Colors.text,
  },
  toolSub: {
    fontSize: 10,
    color: Colors.textMuted,
    textTransform: "uppercase",
    marginTop: 4,
  },
});
