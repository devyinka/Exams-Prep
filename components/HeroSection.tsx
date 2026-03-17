import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Trophy, Zap } from "lucide-react-native";
import { Animated, Dimensions, Easing, Platform } from "react-native";
import styled from "styled-components/native";
import { C } from "@/constants/Colors";

const SW = Dimensions.get("window").width;

function extractYoutubeId(value?: string): string {
  if (!value) return "";

  const match = value.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : value.trim();
}

function IntroVideoPlayer({ videoId }: { videoId: string }) {
  if (!videoId) {
    return <VisualSub>Video unavailable right now.</VisualSub>;
  }

  if (Platform.OS === "web") {
    return React.createElement("iframe", {
      src: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`,
      width: "100%",
      height: "220",
      frameBorder: "0",
      allow:
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
      allowFullScreen: true,
      style: { borderRadius: 12, border: "none" },
    });
  }

  const { WebView } = require("react-native-webview");

  return (
    <WebView
      source={{
        uri: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`,
      }}
      style={{ width: SW - 104, height: 220, borderRadius: 12 }}
      allowsFullscreenVideo
      javaScriptEnabled
      mediaPlaybackRequiresUserAction={false}
      allowsInlineMediaPlayback
    />
  );
}

export function HeroSection({ onStart }: { onStart: () => void }) {
  const [playing, setPlaying] = useState(false);
  const aceDrop = useRef(new Animated.Value(-90)).current;
  const aceOpacity = useRef(new Animated.Value(0)).current;
  const aceScale = useRef(new Animated.Value(0.92)).current;
  const everySlide = useRef(new Animated.Value(-72)).current;
  const everyOpacity = useRef(new Animated.Value(0)).current;
  const everyScale = useRef(new Animated.Value(0.94)).current;
  const examSlide = useRef(new Animated.Value(-108)).current;
  const examOpacity = useRef(new Animated.Value(0)).current;
  const examScale = useRef(new Animated.Value(0.92)).current;
  const introVideoId = extractYoutubeId(
    process.env.EXPO_PUBLIC_YOUTUBE_JAMB_PRACTICE,
  );

  useEffect(() => {
    Animated.sequence([
      Animated.delay(160),
      Animated.parallel([
        Animated.timing(aceDrop, {
          toValue: 0,
          duration: 720,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(aceOpacity, {
          toValue: 1,
          duration: 520,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(aceScale, {
          toValue: 1,
          duration: 720,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(120),
      Animated.parallel([
        Animated.timing(everySlide, {
          toValue: 0,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(everyOpacity, {
          toValue: 1,
          duration: 520,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(everyScale, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(100),
      Animated.parallel([
        Animated.timing(examSlide, {
          toValue: 0,
          duration: 760,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(examOpacity, {
          toValue: 1,
          duration: 560,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(examScale, {
          toValue: 1,
          duration: 760,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [
    aceDrop,
    aceOpacity,
    aceScale,
    everyOpacity,
    everyScale,
    everySlide,
    examOpacity,
    examScale,
    examSlide,
  ]);

  return (
    <HeroWrap>
      <ComicBadge>
        <ComicBadgeTxt>NEW CBT FORMAT! 🔥</ComicBadgeTxt>
      </ComicBadge>

      <HeroTitle>
        <AnimatedHeroLine
          style={{
            opacity: aceOpacity,
            transform: [{ translateY: aceDrop }, { scale: aceScale }],
          }}
        >
          ACE
        </AnimatedHeroLine>
        <AnimatedHeroLine
          accent
          style={{
            opacity: everyOpacity,
            transform: [{ translateX: everySlide }, { scale: everyScale }],
          }}
        >
          EVERY
        </AnimatedHeroLine>
        <AnimatedHeroLine
          style={{
            opacity: examOpacity,
            transform: [{ translateX: examSlide }, { scale: examScale }],
          }}
        >
          EXAM.
        </AnimatedHeroLine>
      </HeroTitle>

      <HeroSub>
        Join <HeroHL>50,000+</HeroHL> students crushing{"\n"}
        JAMB, WAEC & NECO with PrepNG
      </HeroSub>

      <StatsRow>
        {[
          { val: "95%", label: "Pass Rate", color: C.green },
          { val: "5K+", label: "Questions", color: C.blue },
          { val: "₦500", label: "/month", color: C.green },
        ].map((item) => (
          <StatCard key={item.label}>
            <StatVal color={item.color}>{item.val}</StatVal>
            <StatLabel>{item.label}</StatLabel>
          </StatCard>
        ))}
      </StatsRow>

      <PrimWrap onPress={onStart}>
        <PrimBtn colors={[C.green, "#0891b2"]}>
          <PrimTxt>START PRACTICING</PrimTxt>
          <ArrowRight size={18} color="#fff" />
        </PrimBtn>
      </PrimWrap>

      <SmallNote>
        ✓ Free forever · ✓ No credit card · ✓ Cancel anytime
      </SmallNote>

      <VisualCard colors={["#0f172a", "#4c1d95", "#831843"]}>
        {playing ? (
          <VideoContainer>
            <IntroVideoPlayer videoId={introVideoId} />
            <PlayTouchable
              onPress={() => setPlaying(!playing)}
              style={{ marginTop: 12 }}
            >
              <VisualSub>⏹ Close Video</VisualSub>
            </PlayTouchable>
          </VideoContainer>
        ) : (
          <>
            <PlayTouchable onPress={() => setPlaying(true)}>
              <PlayWrap>
                <PlayBtn colors={["#2dd4bf", "#0891b2"]}>
                  <VisualTitle style={{ fontSize: 28, marginBottom: 0 }}>
                    ▶
                  </VisualTitle>
                </PlayBtn>
              </PlayWrap>
            </PlayTouchable>
            <VisualTitle>Watch CBT Intro Demo</VisualTitle>
            <VisualSub>Learn how to use the CBT system 🎓</VisualSub>

            <FloatBadge top={10} right={10}>
              <FloatInner colors={["#4ade80", "#10b981"]}>
                <Trophy size={16} color="#fff" />
                <FloatVal>95%</FloatVal>
                <FloatLbl>Pass Rate</FloatLbl>
              </FloatInner>
            </FloatBadge>

            <FloatBadge bottom={10} left={10}>
              <FloatInner colors={["#60a5fa", "#a855f7"]}>
                <Zap size={16} color="#fff" />
                <FloatVal>50K+</FloatVal>
                <FloatLbl>Students</FloatLbl>
              </FloatInner>
            </FloatBadge>
          </>
        )}
      </VisualCard>
    </HeroWrap>
  );
}

const HeroWrap = styled.View`
  padding: 20px;
  padding-top: 28px;
`;

const ComicBadge = styled.View`
  align-self: flex-start;
  background-color: ${C.card};
  padding-horizontal: 14px;
  padding-vertical: 7px;
  border-radius: 12px;
  border-width: 1.5px;
  border-color: ${C.green};
  margin-bottom: 16px;
`;

const ComicBadgeTxt = styled.Text`
  font-weight: 900;
  font-size: 12px;
  color: ${C.green};
`;

const HeroTitle = styled.View`
  margin-bottom: 14px;
`;

const AnimatedHeroLine = styled(Animated.Text)<{ accent?: boolean }>`
  font-size: 54px;
  font-weight: 900;
  color: ${(p) => (p.accent ? C.green : "#f8fafc")};
  line-height: 58px;
`;

const HeroSub = styled.Text`
  font-size: 16px;
  color: #cbd5e1;
  font-weight: 700;
  margin-bottom: 20px;
  line-height: 25px;
`;

const HeroHL = styled.Text`
  color: ${C.green};
  font-weight: 900;
`;

const StatsRow = styled.View`
  flex-direction: row;
  gap: 10px;
  margin-bottom: 20px;
`;

const StatCard = styled.View`
  flex: 1;
  background-color: ${C.card};
  border-radius: 16px;
  padding: 12px;
  align-items: center;
  border-width: 1.5px;
  border-color: ${C.border};
  shadow-color: #000;
  shadow-opacity: 0.07;
  shadow-radius: 8px;
  elevation: 3;
`;

const StatVal = styled.Text<{ color: string }>`
  font-size: 20px;
  font-weight: 900;
  color: ${(p) => p.color};
`;

const StatLabel = styled.Text`
  font-size: 10px;
  color: ${C.muted};
  font-weight: 700;
  margin-top: 2px;
`;

const PrimWrap = styled.TouchableOpacity`
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 12px;
`;

const PrimBtn = styled(LinearGradient)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding-vertical: 16px;
  gap: 8px;
`;

const PrimTxt = styled.Text`
  color: #fff;
  font-weight: 900;
  font-size: 16px;
`;

const SmallNote = styled.Text`
  text-align: center;
  color: ${C.muted};
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 22px;
`;

const VisualCard = styled(LinearGradient)`
  border-radius: 24px;
  padding: 32px;
  align-items: center;
  margin-top: 4px;
  overflow: hidden;
`;

const PlayWrap = styled.View`
  width: 76px;
  height: 76px;
  border-radius: 38px;
  overflow: hidden;
  margin-bottom: 12px;
`;

const PlayBtn = styled(LinearGradient)`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

const VisualTitle = styled.Text`
  color: #fff;
  font-weight: 900;
  font-size: 17px;
  margin-bottom: 4px;
`;

const PlayTouchable = styled.TouchableOpacity`
  align-items: center;
`;

const VideoContainer = styled.View`
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  align-items: center;
`;

const VisualSub = styled.Text`
  color: #d1d5db;
  font-size: 13px;
  font-weight: 700;
`;

const FloatBadge = styled.View<{
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}>`
  position: absolute;
  border-radius: 14px;
  border-width: 3px;
  border-color: #fff;
  ${(p) => (p.top !== undefined ? `top: ${p.top}px;` : "")}
  ${(p) => (p.bottom !== undefined ? `bottom: ${p.bottom}px;` : "")}
  ${(p) => (p.left !== undefined ? `left: ${p.left}px;` : "")}
  ${(p) => (p.right !== undefined ? `right: ${p.right}px;` : "")}
`;

const FloatInner = styled(LinearGradient)`
  padding: 10px;
  border-radius: 11px;
  align-items: center;
`;

const FloatVal = styled.Text`
  color: #fff;
  font-weight: 900;
  font-size: 15px;
`;

const FloatLbl = styled.Text`
  color: rgba(255, 255, 255, 0.85);
  font-size: 9px;
  font-weight: 700;
`;
