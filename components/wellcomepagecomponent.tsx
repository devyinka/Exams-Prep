import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import {
  Zap,
  Target,
  Award,
  BookOpen,
  Brain,
  ArrowRight,
  Trophy,
} from "lucide-react-native";
import { Animated, Dimensions } from "react-native";
import styled from "styled-components/native";
import { testimonials } from "@/constants/mockdata";

const SW = Dimensions.get("window").width;

// ---------------------------------------------
// SHARED STYLED COMPONENTS
// ---------------------------------------------
const BadgePill = styled.Text`
  align-self: center;
  background-color: #0d2535;
  color: #2dd4bf;
  padding-horizontal: 16px;
  padding-vertical: 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 900;
  overflow: hidden;
  margin-bottom: 12px;
  text-align: center;
  border-width: 1px;
  border-color: #1e3a4a;
`;

const SectionTitle = styled.Text`
  font-size: 30px;
  font-weight: 900;
  color: #f8fafc;
  text-align: center;
  line-height: 38px;
  margin-bottom: 8px;
`;

const AccentText = styled.Text`
  color: #2dd4bf;
`;

const SectionSub = styled.Text`
  text-align: center;
  color: #94a3b8;
  font-weight: 600;
  margin-bottom: 20px;
  font-size: 14px;
`;

const Section = styled.View`
  padding: 20px;
  padding-top: 30px;
  background-color: #061c24;
`;

const DarkSec = styled.View`
  padding: 24px;
  padding-top: 30px;
  background-color: #061c24;
`;

const DarkTitle = styled(SectionTitle)`
  color: #f8fafc;
`;

// ---------------------------------------------
// HEADER
// ---------------------------------------------
const HeaderWrap = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-horizontal: 16px;
  padding-vertical: 12px;
  background-color: #061c24;
  border-bottom-width: 1px;
  border-bottom-color: #1e3a4a;
`;
const HLeft = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 10px;
`;
const LogoBox = styled(LinearGradient)`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  align-items: center;
  justify-content: center;
`;
const LogoText = styled.Text`
  font-size: 19px;
  font-weight: 900;
  color: #2dd4bf;
`;
const OnlineRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
`;
const OnlineDot = styled.View`
  width: 7px;
  height: 7px;
  border-radius: 4px;
  background-color: #34d399;
`;
const OnlineLabel = styled.Text`
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
`;
const HRight = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
const LoginBtn = styled.TouchableOpacity`
  padding-horizontal: 12px;
  padding-vertical: 8px;
`;
const LoginTxt = styled.Text`
  font-weight: 700;
  color: #f8fafc;
  font-size: 14px;
`;
const SignupBtn = styled(LinearGradient)`
  padding-horizontal: 14px;
  padding-vertical: 9px;
  border-radius: 12px;
`;
const SignupTxt = styled.Text`
  color: #061c24;
  font-weight: 900;
  font-size: 12px;
`;

export const Header = ({
  onLogin,
  onSignup,
}: {
  onLogin: () => void;
  onSignup: () => void;
}) => (
  <HeaderWrap>
    <HLeft>
      <LogoBox colors={["#2dd4bf", "#0891b2"]}>
        <Zap size={18} color="#061c24" strokeWidth={3} />
      </LogoBox>
      <HLeft style={{ gap: 0 }}>
        <LogoText>PrepNG</LogoText>
        <OnlineRow>
          <OnlineDot />
          <OnlineLabel>50K+ ONLINE NOW</OnlineLabel>
        </OnlineRow>
      </HLeft>
    </HLeft>
    <HRight>
      <LoginBtn onPress={onLogin}>
        <LoginTxt>Login</LoginTxt>
      </LoginBtn>
      <LoginBtn onPress={onSignup} style={{ padding: 0 }}>
        <SignupBtn colors={["#2dd4bf", "#0891b2"]}>
          <SignupTxt>START FREE</SignupTxt>
        </SignupBtn>
      </LoginBtn>
    </HRight>
  </HeaderWrap>
);

// ---------------------------------------------
// MARQUEE
// ---------------------------------------------
const MarqueeWrap = styled(LinearGradient)`
  padding-vertical: 10px;
  overflow: hidden;
`;
const MarqueeRow = styled(Animated.View)`
  flex-direction: row;
`;
const MarqueeText = styled.Text`
  color: #f8fafc;
  font-weight: 900;
  font-size: 13px;
`;

export const Marquee = () => {
  const x = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const a = Animated.loop(
      Animated.timing(x, {
        toValue: -SW * 5,
        duration: 28000,
        useNativeDriver: true,
      }),
    );
    a.start();
    return () => a.stop();
  }, []);

  return (
    <MarqueeWrap colors={["#0d2535", "#0a3535", "#0d2535"]}>
      <MarqueeRow style={{ transform: [{ translateX: x }] }}>
        {[
          ...testimonials,
          ...testimonials,
          ...testimonials,
          ...testimonials,
          ...testimonials,
        ].map((t, i) => (
          <MarqueeText key={i}>
            {t}
            {"   ·   "}
          </MarqueeText>
        ))}
      </MarqueeRow>
    </MarqueeWrap>
  );
};

// ---------------------------------------------
// HERO
// ---------------------------------------------
const HeroWrap = styled.View`
  padding: 20px;
  padding-top: 28px;
  background-color: #061c24;
`;
const ComicBadge = styled.View`
  align-self: flex-start;
  background-color: #0d2535;
  padding-horizontal: 14px;
  padding-vertical: 7px;
  border-radius: 12px;
  border-width: 1px;
  border-color: #2dd4bf;
  margin-bottom: 16px;
`;
const ComicBadgeTxt = styled.Text`
  font-weight: 900;
  font-size: 12px;
  color: #2dd4bf;
`;
const HeroTitle = styled.Text`
  font-size: 54px;
  font-weight: 900;
  color: #f8fafc;
  line-height: 58px;
  margin-bottom: 14px;
`;
const HeroAccent = styled.Text`
  color: #2dd4bf;
`;
const HeroSub = styled.Text`
  font-size: 16px;
  color: #94a3b8;
  font-weight: 700;
  margin-bottom: 20px;
  line-height: 25px;
`;
const HeroHL = styled.Text`
  color: #2dd4bf;
  font-weight: 900;
`;
const StatsRow = styled.View`
  flex-direction: row;
  gap: 10px;
  margin-bottom: 20px;
`;
const StatCard = styled.View`
  flex: 1;
  background-color: #0d2535;
  border-radius: 16px;
  padding: 12px;
  align-items: center;
  border-width: 1px;
  border-color: #1e3a4a;
  elevation: 3;
`;
const StatVal = styled.Text<{ color: string }>`
  font-size: 20px;
  font-weight: 900;
  color: ${(p) => p.color};
`;
const StatLabel = styled.Text`
  font-size: 10px;
  color: #94a3b8;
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
  color: #061c24;
  font-weight: 900;
  font-size: 16px;
`;
const SecBtn = styled.TouchableOpacity`
  border-width: 1px;
  border-color: #2dd4bf;
  border-radius: 16px;
  padding-vertical: 14px;
  align-items: center;
  margin-bottom: 12px;
`;
const SecTxt = styled.Text`
  font-weight: 900;
  font-size: 15px;
  color: #2dd4bf;
`;
const SmallNote = styled.Text`
  text-align: center;
  color: #64748b;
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
  color: #f8fafc;
  font-weight: 900;
  font-size: 17px;
  margin-bottom: 4px;
`;
const VisualSub = styled.Text`
  color: #94a3b8;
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
  border-width: 2px;
  border-color: #2dd4bf;
  top: ${(p) => p.top ?? "auto"};
  bottom: ${(p) => p.bottom ?? "auto"};
  left: ${(p) => p.left ?? "auto"};
  right: ${(p) => p.right ?? "auto"};
`;
const FloatInner = styled(LinearGradient)`
  padding: 10px;
  border-radius: 11px;
  align-items: center;
`;
const FloatVal = styled.Text`
  color: #f8fafc;
  font-weight: 900;
  font-size: 15px;
`;
const FloatLbl = styled.Text`
  color: rgba(255, 255, 255, 0.85);
  font-size: 9px;
  font-weight: 700;
`;
// ---------------------------------------------
// EXAM CARDS
// ---------------------------------------------
const EXAMS = [
  {
    id: "jamb",
    name: "JAMB UTME",
    desc: "University entrance beast mode",
    subjects: "English · Maths · Physics · Chemistry",
    badge: "?? MOST POPULAR",
    colors: ["#2dd4bf", "#0891b2", "#06b6d4"] as const,
    icon: <Target size={28} color="#061c24" strokeWidth={3} />,
    stats: [
      { v: "1000+", l: "Questions" },
      { v: "25K+", l: "Students" },
      { v: "95%", l: "Pass Rate" },
    ],
    big: true,
    disabled: false,
  },
  {
    id: "waec",
    name: "WAEC SSCE",
    desc: "Senior secondary powerhouse",
    subjects: "All core subjects covered",
    badge: "? CBT READY",
    colors: ["#38bdf8", "#0891b2"] as const,
    icon: <Award size={28} color="#061c24" strokeWidth={3} />,
    stats: [
      { v: "1500+", l: "Questions" },
      { v: "30K+", l: "Students" },
    ],
    big: false,
    disabled: false,
  },
  {
    id: "neco",
    name: "NECO SSCE",
    desc: "National Examinations Council",
    subjects: "All core subjects covered",
    badge: "?? HOT",
    colors: ["#34d399", "#059669"] as const,
    icon: <BookOpen size={28} color="#061c24" strokeWidth={3} />,
    stats: [
      { v: "800+", l: "Questions" },
      { v: "15K+", l: "Students" },
    ],
    big: false,
    disabled: false,
  },
  {
    id: "post-utme",
    name: "POST-UTME",
    desc: "Launching next month",
    subjects: "University specific drills",
    badge: "?? COMING SOON",
    colors: ["#0891b2", "#0e7490"] as const,
    icon: <Brain size={28} color="#f8fafc" strokeWidth={3} />,
    stats: [],
    big: false,
    disabled: true,
  },
];

const ExamCardWrap = styled.TouchableOpacity`
  margin-bottom: 14px;
`;
const ExamInner = styled(LinearGradient)<{ big?: boolean }>`
  border-radius: 22px;
  padding: 18px;
  padding-bottom: ${(p) => (p.big ? "24px" : "18px")};
  border-width: 1px;
  border-color: #1e3a4a;
  overflow: hidden;
`;
const ExamDecor = styled.View`
  position: absolute;
  top: -40px;
  right: -40px;
  width: 110px;
  height: 110px;
  border-radius: 55px;
  background-color: rgba(255, 255, 255, 0.07);
`;
const ExamBadgeRow = styled.View`
  margin-bottom: 10px;
`;
const ExamBadgePill = styled.View`
  align-self: flex-start;
  background-color: rgba(0, 0, 0, 0.25);
  padding-horizontal: 12px;
  padding-vertical: 5px;
  border-radius: 999px;
  border-width: 1px;
  border-color: rgba(255, 255, 255, 0.3);
`;
const ExamBadgeTxt = styled.Text`
  font-weight: 900;
  font-size: 11px;
  color: #f8fafc;
`;
const ExamBody = styled.View`
  flex-direction: row;
  align-items: flex-start;
  gap: 12px;
`;
const ExamName = styled.Text`
  font-size: 24px;
  font-weight: 900;
  color: #f8fafc;
  line-height: 30px;
  margin-bottom: 4px;
`;
const ExamDesc = styled.Text`
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 700;
  margin-bottom: 4px;
`;
const ExamSubjects = styled.Text`
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
  margin-bottom: 12px;
`;
const ExamStatsRow = styled.View`
  flex-direction: row;
  gap: 14px;
  margin-bottom: 14px;
`;
const ExamStatVal = styled.Text`
  font-size: 20px;
  font-weight: 900;
  color: #f8fafc;
`;
const ExamStatLbl = styled.Text`
  font-size: 10px;
  color: rgba(255, 255, 255, 0.75);
  font-weight: 700;
`;
const ExamBtn = styled.TouchableOpacity<{ borderColor: string }>`
  background-color: rgba(0, 0, 0, 0.25);
  padding-horizontal: 16px;
  padding-vertical: 10px;
  border-radius: 12px;
  align-self: flex-start;
  border-width: 1px;
  border-color: ${(p) => p.borderColor};
`;
const ExamBtnTxt = styled.Text<{ color: string }>`
  font-weight: 900;
  font-size: 13px;
  color: ${(p) => p.color};
`;
const ExamBtnDis = styled.View`
  background-color: rgba(255, 255, 255, 0.1);
  padding-horizontal: 16px;
  padding-vertical: 10px;
  border-radius: 12px;
  align-self: flex-start;
  border-width: 1px;
  border-color: rgba(255, 255, 255, 0.2);
`;
const ExamBtnDisTxt = styled.Text`
  color: rgba(255, 255, 255, 0.6);
  font-weight: 900;
  font-size: 13px;
`;
const ExamIconBox = styled.View`
  width: 60px;
  height: 60px;
  border-radius: 18px;
  background-color: rgba(0, 0, 0, 0.2);
  align-items: center;
  justify-content: center;
`;

export const ExamCards = ({ onSelect }: { onSelect: (id: string) => void }) => (
  <Section>
    <BadgePill>?? CHOOSE YOUR EXAM</BadgePill>
    <SectionTitle>
      Choose Your <AccentText>Path</AccentText>
    </SectionTitle>
    <SectionSub>Practise the exact format. Walk in ready.</SectionSub>
    {EXAMS.map((exam) => (
      <ExamCardWrap
        key={exam.id}
        activeOpacity={exam.disabled ? 1 : 0.85}
        onPress={() => !exam.disabled && onSelect(exam.id)}
      >
        <ExamInner colors={exam.colors} big={exam.big}>
          <ExamDecor />
          <ExamBadgeRow>
            <ExamBadgePill>
              <ExamBadgeTxt>{exam.badge}</ExamBadgeTxt>
            </ExamBadgePill>
          </ExamBadgeRow>
          <ExamBody>
            <ExamBody style={{ flex: 1, flexDirection: "column", gap: 0 }}>
              <ExamName>{exam.name}</ExamName>
              <ExamDesc>{exam.desc}</ExamDesc>
              <ExamSubjects>{exam.subjects}</ExamSubjects>
              {exam.stats.length > 0 && (
                <ExamStatsRow>
                  {exam.stats.map((s) => (
                    <ExamBody
                      key={s.l}
                      style={{ flexDirection: "column", gap: 0 }}
                    >
                      <ExamStatVal>{s.v}</ExamStatVal>
                      <ExamStatLbl>{s.l}</ExamStatLbl>
                    </ExamBody>
                  ))}
                </ExamStatsRow>
              )}
              {exam.disabled ? (
                <ExamBtnDis>
                  <ExamBtnDisTxt>COMING SOON</ExamBtnDisTxt>
                </ExamBtnDis>
              ) : (
                <ExamBtn
                  borderColor={exam.colors[0]}
                  onPress={() => onSelect(exam.id)}
                >
                  <ExamBtnTxt color={exam.colors[0]}>START NOW ?</ExamBtnTxt>
                </ExamBtn>
              )}
            </ExamBody>
            <ExamIconBox>{exam.icon}</ExamIconBox>
          </ExamBody>
        </ExamInner>
      </ExamCardWrap>
    ))}
  </Section>
);

// ---------------------------------------------
// FEATURES
// ---------------------------------------------
const FEATURES = [
  { icon: "?", title: "CBT Simulation", desc: "Exact exam interface so nothing surprises you on test day.", color: "#2dd4bf" },
  { icon: "??", title: "Smart Analytics", desc: "Track weak topics and watch your score climb daily.", color: "#38bdf8" },
  { icon: "??", title: "Leaderboards", desc: "Compete with 50K+ students across Nigeria.", color: "#34d399" },
  { icon: "??", title: "Offline Mode", desc: "Practice anywhere — no data needed.", color: "#06b6d4" },
  { icon: "??", title: "Topic Drills", desc: "Laser-focus on exactly what JAMB loves to ask.", color: "#2dd4bf" },
  { icon: "??", title: "AI Explanations", desc: "Instant detailed explanation for every question.", color: "#38bdf8" },
];

const FeatGrid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 12px;
`;
const FeatCard = styled.View`
  width: ${(SW - 52) / 2}px;
  background-color: #0d2535;
  border-radius: 18px;
  padding: 14px;
  border-width: 1px;
  border-color: #1e3a4a;
  elevation: 3;
`;
const FeatIcon = styled(LinearGradient)`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
`;
const FeatTitle = styled.Text`
  font-weight: 900;
  font-size: 13px;
  color: #f8fafc;
  margin-bottom: 4px;
`;
const FeatDesc = styled.Text`
  font-size: 11px;
  color: #94a3b8;
  line-height: 16px;
`;
const FeatEmoji = styled.Text`
  font-size: 22px;
`;

export const Features = () => (
  <Section>
    <BadgePill>? FEATURES</BadgePill>
    <SectionTitle>
      Why PrepNG <AccentText>Wins</AccentText>
    </SectionTitle>
    <SectionSub>Everything you need. Nothing you don't.</SectionSub>
    <FeatGrid>
      {FEATURES.map((f) => (
        <FeatCard key={f.title}>
          <FeatIcon colors={[f.color + "33", f.color + "11"]}>
            <FeatEmoji>{f.icon}</FeatEmoji>
          </FeatIcon>
          <FeatTitle>{f.title}</FeatTitle>
          <FeatDesc>{f.desc}</FeatDesc>
        </FeatCard>
      ))}
    </FeatGrid>
  </Section>
);

// ---------------------------------------------
// HOW IT WORKS
// ---------------------------------------------
const STEPS = [
  { num: "01", emoji: "??", title: "Create Account", desc: "Sign up free in 2 minutes. No credit card required.", colors: ["#2dd4bf", "#0891b2"] as const },
  { num: "02", emoji: "??", title: "Pick Your Exam", desc: "Choose JAMB, WAEC or NECO and dive in instantly.", colors: ["#38bdf8", "#0891b2"] as const },
  { num: "03", emoji: "?", title: "Practice Daily", desc: "Answer questions, get AI explanations, track your progress.", colors: ["#34d399", "#059669"] as const },
  { num: "04", emoji: "??", title: "Crush the Exam", desc: "Walk in confident. Walk out with your dream score.", colors: ["#06b6d4", "#0e7490"] as const },
];

const StepRow = styled.View`
  flex-direction: row;
  gap: 14px;
  align-items: flex-start;
  background-color: #0d2535;
  border-radius: 18px;
  padding: 14px;
  margin-bottom: 12px;
  border-width: 1px;
  border-color: #1e3a4a;
`;
const StepIconBox = styled(LinearGradient)`
  width: 54px;
  height: 54px;
  border-radius: 16px;
  align-items: center;
  justify-content: center;
`;
const StepIconWrap = styled.View``;
const StepNumBox = styled.View`
  position: absolute;
  top: -8px;
  right: -8px;
  width: 22px;
  height: 22px;
  border-radius: 11px;
  background-color: #2dd4bf;
  align-items: center;
  justify-content: center;
  border-width: 2px;
  border-color: #061c24;
`;
const StepNumTxt = styled.Text`
  font-size: 9px;
  font-weight: 900;
  color: #061c24;
`;
const StepContent = styled.View`
  flex: 1;
  padding-top: 4px;
`;
const StepTitle = styled.Text`
  color: #f8fafc;
  font-weight: 900;
  font-size: 15px;
  margin-bottom: 4px;
`;
const StepDesc = styled.Text`
  color: #94a3b8;
  font-size: 13px;
  line-height: 19px;
`;
const StepEmoji = styled.Text`
  font-size: 26px;
`;

export const HowItWorks = () => (
  <DarkSec>
    <BadgePill>?? HOW IT WORKS</BadgePill>
    <DarkTitle>
      4 Steps to <AccentText>Victory</AccentText>
    </DarkTitle>
    <SectionSub>Simple. Effective. Proven.</SectionSub>
    {STEPS.map((s) => (
      <StepRow key={s.num}>
        <StepIconWrap>
          <StepIconBox colors={s.colors}>
            <StepEmoji>{s.emoji}</StepEmoji>
          </StepIconBox>
          <StepNumBox>
            <StepNumTxt>{s.num}</StepNumTxt>
          </StepNumBox>
        </StepIconWrap>
        <StepContent>
          <StepTitle>{s.title}</StepTitle>
          <StepDesc>{s.desc}</StepDesc>
        </StepContent>
      </StepRow>
    ))}
  </DarkSec>
);

// ---------------------------------------------
// TESTIMONIALS
// ---------------------------------------------
const REVIEWS = [
  { name: "Chidi O.", score: "JAMB 312", text: "PrepNG is the reason I scored 312. The CBT simulation was exactly like the real thing! I practised every day for 3 months.", stars: 5, colors: ["#2dd4bf", "#0891b2"] as const },
  { name: "Amaka B.", score: "WAEC A1x9", text: "I used PrepNG for 3 months and got A1 in all 9 subjects. The AI explanations are great! No cap, this app changes lives.", stars: 5, colors: ["#38bdf8", "#0891b2"] as const },
  { name: "Tunde A.", score: "NECO B2x8", text: "The topic drills saved me. I finally understood topics I had been confused about for years. Highly recommend!", stars: 5, colors: ["#34d399", "#059669"] as const },
];

const StarsRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 2px;
  margin-bottom: 16px;
`;
const Star = styled.Text`
  color: #2dd4bf;
  font-size: 17px;
`;
const RatingTxt = styled.Text`
  color: #94a3b8;
  font-weight: 700;
  font-size: 13px;
  margin-left: 6px;
`;
const TCard = styled.View`
  background-color: #0d2535;
  border-radius: 20px;
  padding: 16px;
  margin-bottom: 12px;
  border-width: 1px;
  border-color: #1e3a4a;
  elevation: 3;
`;
const TText = styled.Text`
  color: #cbd5e1;
  font-style: italic;
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 12px;
`;
const TAuthor = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 10px;
`;
const TAvatar = styled(LinearGradient)`
  width: 42px;
  height: 42px;
  border-radius: 21px;
  align-items: center;
  justify-content: center;
`;
const TAvatarTxt = styled.Text`
  color: #061c24;
  font-weight: 900;
  font-size: 17px;
`;
const TName = styled.Text`
  font-weight: 900;
  color: #f8fafc;
  font-size: 14px;
`;
const TBadge = styled.View`
  background-color: #061c24;
  padding-horizontal: 10px;
  padding-vertical: 3px;
  border-radius: 999px;
  margin-top: 3px;
  align-self: flex-start;
  border-width: 1px;
  border-color: #1e3a4a;
`;
const TBadgeTxt = styled.Text`
  color: #2dd4bf;
  font-weight: 900;
  font-size: 11px;
`;
const TStarsWrap = styled.View`
  margin-left: auto;
  flex-direction: row;
`;

export const Testimonials = () => (
  <Section>
    <BadgePill>?? TESTIMONIALS</BadgePill>
    <SectionTitle>
      Students Are <AccentText>Winning ??</AccentText>
    </SectionTitle>
    <StarsRow>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i}>?</Star>
      ))}
      <RatingTxt>4.9/5 from 2,000+ reviews</RatingTxt>
    </StarsRow>
    {REVIEWS.map((r) => (
      <TCard key={r.name}>
        <TText>"{r.text}"</TText>
        <TAuthor>
          <TAvatar colors={r.colors}>
            <TAvatarTxt>{r.name[0]}</TAvatarTxt>
          </TAvatar>
          <ExamBody style={{ flexDirection: "column", gap: 0 }}>
            <TName>{r.name}</TName>
            <TBadge>
              <TBadgeTxt>{r.score}</TBadgeTxt>
            </TBadge>
          </ExamBody>
          <TStarsWrap>
            {Array(r.stars)
              .fill(0)
              .map((_, i) => (
                <Star key={i}>?</Star>
              ))}
          </TStarsWrap>
        </TAuthor>
      </TCard>
    ))}
  </Section>
);

// ---------------------------------------------
// PRICING
// ---------------------------------------------
const FREE_FEATURES = ["20 questions/day", "Basic analytics", "JAMB only", "Ads supported"];
const PREMIUM_FEATURES = ["Unlimited questions", "All 3 exams (JAMB, WAEC, NECO)", "AI explanations", "Full analytics dashboard", "Offline mode", "Leaderboards", "No ads"];

const PriceCard = styled.View`
  background-color: #0d2535;
  border-radius: 22px;
  padding: 22px;
  border-width: 1px;
  border-color: #1e3a4a;
  margin-bottom: 8px;
`;
const PlanName = styled.Text`
  color: #94a3b8;
  font-weight: 900;
  font-size: 17px;
  margin-bottom: 5px;
`;
const PlanAmt = styled.Text`
  color: #f8fafc;
  font-weight: 900;
  font-size: 42px;
  margin-bottom: 4px;
`;
const PlanSub = styled.Text`
  color: #94a3b8;
  font-size: 13px;
  margin-bottom: 16px;
`;
const PriceRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 10px;
  margin-bottom: 9px;
`;
const CheckFree = styled.View`
  width: 20px;
  height: 20px;
  border-radius: 10px;
  background-color: #1e3a4a;
  align-items: center;
  justify-content: center;
`;
const CheckPremium = styled.View`
  width: 20px;
  height: 20px;
  border-radius: 10px;
  background-color: #061c24;
  align-items: center;
  justify-content: center;
`;
const CheckTxtFree = styled.Text`
  color: #64748b;
  font-size: 11px;
  font-weight: 900;
`;
const CheckTxtPremium = styled.Text`
  color: #2dd4bf;
  font-size: 11px;
  font-weight: 900;
`;
const PriceItemFree = styled.Text`
  color: #94a3b8;
  font-weight: 600;
  font-size: 13px;
  flex: 1;
`;
const PriceItemPremium = styled.Text`
  color: #f8fafc;
  font-weight: 600;
  font-size: 13px;
  flex: 1;
`;
const PlanBtnFree = styled.TouchableOpacity`
  margin-top: 16px;
  padding-vertical: 15px;
  background-color: #1e3a4a;
  border-radius: 14px;
  align-items: center;
  border-width: 1px;
  border-color: #2dd4bf;
`;
const PlanBtnFreeTxt = styled.Text`
  color: #2dd4bf;
  font-weight: 900;
  font-size: 14px;
`;
const PopularTag = styled.View`
  align-self: center;
  background-color: #2dd4bf;
  padding-horizontal: 16px;
  padding-vertical: 6px;
  border-radius: 999px;
  border-width: 1px;
  border-color: #0891b2;
  margin-bottom: -14px;
  z-index: 10;
`;
const PopularTagTxt = styled.Text`
  font-weight: 900;
  font-size: 12px;
  color: #061c24;
`;
const PriceCardPremium = styled(LinearGradient)`
  border-radius: 22px;
  padding: 22px;
  padding-top: 30px;
  border-width: 1px;
  border-color: #2dd4bf;
`;
const PlanNamePremium = styled.Text`
  color: rgba(255, 255, 255, 0.8);
  font-weight: 900;
  font-size: 17px;
  margin-bottom: 5px;
`;
const PlanAmtPremium = styled.Text`
  color: #f8fafc;
  font-weight: 900;
  font-size: 42px;
  margin-bottom: 4px;
`;
const PlanPer = styled.Text`
  font-size: 20px;
  color: rgba(255, 255, 255, 0.7);
`;
const PlanSubPremium = styled.Text`
  color: rgba(255, 255, 255, 0.75);
  font-size: 13px;
  margin-bottom: 16px;
`;
const PlanBtnPremium = styled.TouchableOpacity`
  margin-top: 16px;
  padding-vertical: 15px;
  background-color: #061c24;
  border-radius: 14px;
  align-items: center;
`;
const PlanBtnPremiumTxt = styled.Text`
  color: #2dd4bf;
  font-weight: 900;
  font-size: 14px;
`;
const PayNote = styled.Text`
  text-align: center;
  color: rgba(255, 255, 255, 0.45);
  font-size: 11px;
  margin-top: 8px;
`;

export const Pricing = ({
  onFree,
  onPremium,
}: {
  onFree: () => void;
  onPremium: () => void;
}) => (
  <DarkSec>
    <BadgePill>?? PRICING</BadgePill>
    <DarkTitle>
      Simple, <AccentText>Fair</AccentText> Pricing
    </DarkTitle>
    <SectionSub>Start free. Upgrade when ready.</SectionSub>
    <PriceCard>
      <PlanName>FREE</PlanName>
      <PlanAmt>?0</PlanAmt>
      <PlanSub>Forever free — no credit card</PlanSub>
      {FREE_FEATURES.map((f) => (
        <PriceRow key={f}>
          <CheckFree><CheckTxtFree>?</CheckTxtFree></CheckFree>
          <PriceItemFree>{f}</PriceItemFree>
        </PriceRow>
      ))}
      <PlanBtnFree onPress={onFree}>
        <PlanBtnFreeTxt>START FREE ?</PlanBtnFreeTxt>
      </PlanBtnFree>
    </PriceCard>
    <PopularTag>
      <PopularTagTxt>? MOST POPULAR</PopularTagTxt>
    </PopularTag>
    <PriceCardPremium colors={["#2dd4bf", "#0891b2"]}>
      <PlanNamePremium>PREMIUM</PlanNamePremium>
      <PlanAmtPremium>
        ?500<PlanPer>/mo</PlanPer>
      </PlanAmtPremium>
      <PlanSubPremium>Billed monthly · cancel anytime</PlanSubPremium>
      {PREMIUM_FEATURES.map((f) => (
        <PriceRow key={f}>
          <CheckPremium><CheckTxtPremium>?</CheckTxtPremium></CheckPremium>
          <PriceItemPremium>{f}</PriceItemPremium>
        </PriceRow>
      ))}
      <PlanBtnPremium onPress={onPremium}>
        <PlanBtnPremiumTxt>GET PREMIUM ?</PlanBtnPremiumTxt>
      </PlanBtnPremium>
      <PayNote>7-day free trial · no commitment</PayNote>
    </PriceCardPremium>
  </DarkSec>
);

// ---------------------------------------------
// FINAL CTA
// ---------------------------------------------
const CtaSec = styled(LinearGradient)`
  padding: 24px;
  padding-top: 36px;
  padding-bottom: 44px;
  align-items: center;
`;
const CtaBubble = styled.View`
  background-color: #0d2535;
  padding-horizontal: 16px;
  padding-vertical: 9px;
  border-radius: 14px;
  border-width: 1px;
  border-color: #2dd4bf;
  margin-bottom: 20px;
  transform: rotate(-2deg);
`;
const CtaBubbleTxt = styled.Text`
  font-weight: 900;
  font-size: 13px;
  color: #2dd4bf;
`;
const CtaTitle = styled.Text`
  font-size: 36px;
  font-weight: 900;
  color: #f8fafc;
  text-align: center;
  line-height: 42px;
  margin-bottom: 12px;
`;
const CtaSub = styled.Text`
  font-size: 15px;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 700;
  text-align: center;
  line-height: 23px;
  margin-bottom: 22px;
`;
const AvatarRow = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 24px;
`;
const Avatar = styled.View<{ bg: string; ml: number }>`
  width: 42px;
  height: 42px;
  border-radius: 21px;
  border-width: 2px;
  border-color: #2dd4bf;
  background-color: ${(p) => p.bg};
  margin-left: ${(p) => p.ml}px;
`;
const CtaRating = styled.Text`
  color: rgba(255, 255, 255, 0.9);
  font-weight: 700;
  font-size: 12px;
`;
const CtaPrimBtn = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background-color: #f8fafc;
  padding-vertical: 17px;
  padding-horizontal: 24px;
  border-radius: 16px;
  border-width: 1px;
  border-color: #2dd4bf;
  width: 100%;
  margin-bottom: 12px;
  elevation: 6;
`;
const CtaPrimTxt = styled.Text`
  color: #0891b2;
  font-weight: 900;
  font-size: 16px;
`;
const CtaSecBtn = styled.TouchableOpacity`
  background-color: rgba(0, 0, 0, 0.3);
  padding-vertical: 17px;
  padding-horizontal: 24px;
  border-radius: 16px;
  border-width: 1px;
  border-color: #2dd4bf;
  width: 100%;
  align-items: center;
  margin-bottom: 12px;
`;
const CtaSecTxt = styled.Text`
  color: #f8fafc;
  font-weight: 900;
  font-size: 16px;
`;
const CtaNote = styled.Text`
  color: rgba(255, 255, 255, 0.6);
  font-size: 11px;
  font-weight: 600;
`;
const YellowStar = styled(Star)`
  color: #2dd4bf;
`;

export const FinalCTA = ({
  onSignup,
  onLogin,
}: {
  onSignup: () => void;
  onLogin: () => void;
}) => (
  <CtaSec colors={["#061c24", "#0d2535", "#0a3535"]}>
    <CtaBubble>
      <CtaBubbleTxt>LIMITED TIME: FREE TRIAL! ??</CtaBubbleTxt>
    </CtaBubble>
    <CtaTitle>START WINNING{"\n"}TODAY!</CtaTitle>
    <CtaSub>
      50,000+ students are already crushing their exams.{"\n"}
      Join them in the next 2 minutes.
    </CtaSub>
    <AvatarRow>
      {["#2dd4bf", "#38bdf8", "#34d399", "#06b6d4", "#0891b2"].map((c, i) => (
        <Avatar key={i} bg={c} ml={i === 0 ? 0 : -12} />
      ))}
      <StarsRow style={{ marginLeft: 12, marginBottom: 0 }}>
        <StarsRow style={{ marginBottom: 0 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <YellowStar key={i}>?</YellowStar>
          ))}
        </StarsRow>
        <CtaRating>4.9/5 · 2,000+ reviews</CtaRating>
      </StarsRow>
    </AvatarRow>
    <CtaPrimBtn onPress={onSignup}>
      <CtaPrimTxt>CREATE FREE ACCOUNT</CtaPrimTxt>
      <Zap size={20} color="#0891b2" />
    </CtaPrimBtn>
    <CtaSecBtn onPress={onLogin}>
      <CtaSecTxt>I HAVE AN ACCOUNT</CtaSecTxt>
    </CtaSecBtn>
    <CtaNote>? No credit card · ? Cancel anytime · ? 7-day free trial</CtaNote>
  </CtaSec>
);
