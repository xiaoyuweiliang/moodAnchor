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

function getGreeting() {
    const h = new Date().getHours();
    if (h < 5) return "Good Night";
    if (h < 12) return "Good Morning";
    if (h < 18) return "Good Afternoon";
    return "Good Evening";
}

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

export default function AnchorTab() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { handleMoodSelect, openSettings } = useMoodAnchor();
    const greeting = getGreeting();
    const dateStr = new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
    });

    return (
        <View
            style={[
                styles.container,
                { paddingTop: insets.top + 16 },
            ]}
        >
            <TabHeader />
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Animated.Text
                    entering={FadeInDown.duration(220)}
                    style={styles.date}
                >
                    {dateStr}
                </Animated.Text>
                <Animated.Text
                    entering={FadeInDown.delay(60).duration(220)}
                    style={styles.greeting}
                >
                    {greeting}.
                </Animated.Text>

                <Animated.View
                    entering={FadeInDown.delay(120).duration(260)}
                    style={styles.row1}
                >
                    <Pressable
                        style={[styles.card, styles.cardLarge]}
                        onPress={() => {
                            handleMoodSelect(MOODS[0]);
                            router.push("/flow");
                        }}
                    >
                        <View
                            style={[styles.iconWrap, { backgroundColor: Colors.stone[50] }]}
                        >
                            <Ionicons
                                name={getMoodIconName(MoodType.GROUNDING)}
                                size={20}
                                color={Colors.stone[500]}
                            />
                        </View>
                        <View>
                            <Text style={styles.cardTitle}>Grounding</Text>
                            <Text style={styles.cardDesc}>
                                Find your center{"\n"}in the storm.
                            </Text>
                        </View>
                    </Pressable>
                    <View style={styles.col}>
                        <Pressable
                            style={[styles.card, styles.cardSmall]}
                            onPress={() => {
                                handleMoodSelect(MOODS[1]);
                                router.push("/flow");
                            }}
                        >
                            <View style={[styles.iconWrap, { backgroundColor: "#fff1f280" }]}>
                                <Ionicons
                                    name={getMoodIconName(MoodType.SOFTNESS)}
                                    size={20}
                                    color="#fb7185"
                                />
                            </View>
                            <Text style={styles.cardTitleSm}>Softness</Text>
                        </Pressable>
                        <Pressable
                            style={[styles.card, styles.cardSmall]}
                            onPress={() => {
                                handleMoodSelect(MOODS[2]);
                                router.push("/flow");
                            }}
                        >
                            <View style={[styles.iconWrap, { backgroundColor: "#f0f9ff80" }]}>
                                <Ionicons
                                    name={getMoodIconName(MoodType.CONNECTION)}
                                    size={20}
                                    color="#0ea5e9"
                                />
                            </View>
                            <Text style={styles.cardTitleSm}>Connection</Text>
                        </Pressable>
                    </View>
                </Animated.View>

                <Animated.View
                    entering={FadeInDown.delay(200).duration(260)}
                >
                <Pressable
                    style={[styles.card, styles.cardRow]}
                    onPress={() => {
                        handleMoodSelect(MOODS[3]);
                        router.push("/flow");
                    }}
                >
                    <View
                        style={[
                            styles.iconWrap,
                            styles.iconWrapMd,
                            { backgroundColor: "#fff7ed" },
                        ]}
                    >
                        <Ionicons
                            name={getMoodIconName(MoodType.RELEASE)}
                            size={24}
                            color="#f97316"
                        />
                    </View>
                    <View>
                        <Text style={styles.cardTitle}>Release</Text>
                        <Text style={styles.cardDescSm}>Let go of the weight</Text>
                    </View>
                    <View style={styles.rowArrowWrap}>
                        <Ionicons name="arrow-forward" size={18} color="#fdba74" />
                    </View>
                </Pressable>
                </Animated.View>

                <Animated.View
                    entering={FadeInDown.delay(260).duration(260)}
                >
                <Pressable
                    style={[styles.card, styles.cardRow]}
                    onPress={() => {
                        handleMoodSelect(MOODS[4]);
                        router.push("/flow");
                    }}
                >
                    <View
                        style={[
                            styles.iconWrap,
                            styles.iconWrapMd,
                            { backgroundColor: "#fefce8" },
                        ]}
                    >
                        <Ionicons
                            name={getMoodIconName(MoodType.COURAGE)}
                            size={24}
                            color="#eab308"
                        />
                    </View>
                    <View>
                        <Text style={styles.cardTitle}>Courage</Text>
                        <Text style={styles.cardDescSm}>Break through barriers</Text>
                    </View>
                    <View style={styles.rowArrowWrap}>
                        <Ionicons name="arrow-forward" size={18} color="#fdba74" />
                    </View>
                </Pressable>
                </Animated.View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: Colors.background,
     },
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
    scroll: { flex: 1 },
    scrollContent: { paddingHorizontal: 20, paddingBottom: 24 },
    date: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 2,
        color: Colors.textMuted2,
        marginBottom: 12,
        textTransform: "uppercase",
    },
    greeting: {
        fontSize: 40,
        fontFamily: "CormorantGaramond",
        fontWeight: "700",
        color: Colors.text,
        marginBottom: 24,
    },
    row1: { flexDirection: "row", gap: 16, marginBottom: 16 },
    card: {
        backgroundColor: Colors.white,
        borderRadius: 32,
        padding: 24,
        borderWidth: 1,
        borderColor: Colors.stone[100],
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.04,
        shadowRadius: 30,
        elevation: 4,
    },
    cardLarge: { flex: 1.2, justifyContent: "space-between" },
    col: { flex: 1, gap: 16 },
    cardSmall: {
        flex: 1,
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        padding: 20,
    },
    cardRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        height: 100,
        marginBottom: 16,
        paddingHorizontal: 24,
    },
    rowArrowWrap: {
        marginLeft: "auto",
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#ffedd5",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#fdba74",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 3,
    },
    iconWrap: {
        width: 40,
        height: 40,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 8,
    },
    iconWrapMd: { width: 48, height: 48, borderRadius: 20 },
    cardTitle: {
        fontSize: 24,
        fontFamily: "CormorantGaramond",
        color: Colors.text,
        marginTop: 8,
    },
    cardTitleSm: {
        fontSize: 18,
        fontFamily: "CormorantGaramond",
        color: Colors.text,
    },
    cardDesc: {
        fontSize: 12,
        color: Colors.textMuted2,
        marginTop: 8,
        lineHeight: 18,
    },
    cardDescSm: { fontSize: 12, color: Colors.textMuted },
});
