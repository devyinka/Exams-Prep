import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import {
  Header,
  Marquee,
  ExamCards,
  Features,
  HowItWorks,
  Testimonials,
  Pricing,
  FinalCTA,
} from "@/components/wellcomepagecomponent";
import { HeroSection } from "@/components/HeroSection";
import { Zap } from "lucide-react-native";
export default function WellcomePage() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const go = (path: string) => router.push(path as any);

  return (
    <View style={[st.root, { paddingTop: insets.top }]}>
      <StatusBar style="light" backgroundColor="#061c24" />
      <Header onLogin={() => go("/login")} onSignup={() => go("/signup")} />
      <Marquee />
      <ScrollView showsVerticalScrollIndicator={false} bounces>
        <HeroSection onStart={() => go("/exam-select")} />
        <ExamCards onSelect={(id) => go(`/exam-select?exam=${id}`)} />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing
          onFree={() => go("/exam-select")}
          onPremium={() => go("/signup")}
        />
        <FinalCTA onSignup={() => go("/signup")} onLogin={() => go("/login")} />
        <LinearGradient colors={["#030712", "#111827"]} style={st.footer}>
          <LinearGradient colors={["#2dd4bf", "#0891b2"]} style={st.footerLogo}>
            <Zap size={14} color="#fff" strokeWidth={3} />
          </LinearGradient>
          <Text style={st.footerBrand}>PrepNG</Text>
          <Text style={st.footerNote}>
            © 2026 PrepNG. Built to make Nigerian students unstoppable.
          </Text>
        </LinearGradient>
      </ScrollView>
    </View>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#061c24" },

  footerBrand: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 15,
    marginBottom: 4,
  },
  footer: {
    padding: 26,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#1f2937",
  },
  footerLogo: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  footerNote: { color: "#6b7280", fontSize: 12, textAlign: "center" },
});
