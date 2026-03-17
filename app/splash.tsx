import { useRouter } from "expo-router";
import React from "react";
import { Dimensions } from "react-native";
import styled from "styled-components/native";

import { Ic } from "@/components/Icon";
import { C } from "@/constants/Colors";

const { height } = Dimensions.get("window");

export default function SplashScreen() {
  const router = useRouter();
  return (
    <Screen>
      {/* Full-screen background */}
      <SplashImage
        source={{
          uri: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&auto=format&fit=crop",
        }}
        resizeMode="cover"
      />
      <Overlay />

      {/* Logo / branding section — expands to fill available space */}
      <LogoSection>
        <Logo>
          <Ic n="zap" sz={40} col="#000" />
        </Logo>
        <AppTitle>PrepNG</AppTitle>
        <Tagline>Your Exam. Your Terms.</Tagline>

        <StatsContainer>
          {[
            ["50K+", "Students"],
            ["JAMB", "Ready"],
            ["WAEC", "Ready"],
          ].map(([v, l]) => (
            <StatCard key={v}>
              <StatValue>{v}</StatValue>
              <StatLabel>{l}</StatLabel>
            </StatCard>
          ))}
        </StatsContainer>
      </LogoSection>

      {/* Bottom section: button then ticker bar */}
      <BottomSection>
        <GetStartedButton onPress={() => router.push("/onboarding")}>
          <GetStartedText>Get Started</GetStartedText>
        </GetStartedButton>
        <TickerContainer>
          <TickerText>
            {"JAMB 2025 · WAEC 2025 · AI TUTOR · LIVE SESSIONS · LEADERBOARD · 50,000+ STUDENTS PREPPING · ".repeat(
              5,
            )}
          </TickerText>
        </TickerContainer>
      </BottomSection>
    </Screen>
  );
}

const Screen = styled.View`
  flex: 1;
  background-color: #000;
`;

const SplashImage = styled.Image`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: ${height}px;
  opacity: 0.55;
`;

const Overlay = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: ${height}px;
  background-color: rgba(4, 4, 4, 0.75);
`;

/* Branding section fills all available vertical space */
const LogoSection = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding-horizontal: 24px;
  padding-top: 60px;
`;

const Logo = styled.View`
  width: 80px;
  height: 80px;
  background-color: ${C.green};
  border-radius: 24px;
  align-items: center;
  justify-content: center;
  shadow-color: rgba(45, 212, 191, 0.5);
  shadow-offset: 0px 0px;
  shadow-opacity: 1;
  shadow-radius: 28px;
  elevation: 10;
`;

const AppTitle = styled.Text`
  font-family: Syne;
  font-weight: 800;
  font-size: 58px;
  color: #fff;
  letter-spacing: -1.16px;
  line-height: 58px;
  text-shadow-color: rgba(0, 0, 0, 0.6);
  text-shadow-offset: 0px 4px;
  text-shadow-radius: 12px;
  margin-top: 22px;
`;

const Tagline = styled.Text`
  font-family: JetBrains Mono;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 1.1px;
  margin-top: 12px;
  text-transform: uppercase;
`;

const StatsContainer = styled.View`
  flex-direction: row;
  gap: 10px;
  justify-content: center;
  margin-top: 28px;
`;

const StatCard = styled.View`
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 10px;
  padding-horizontal: 14px;
  padding-vertical: 8px;
  align-items: center;
`;

const StatValue = styled.Text`
  font-family: Syne;
  font-weight: 800;
  font-size: 15px;
  color: ${C.green};
`;

const StatLabel = styled.Text`
  font-family: DM Sans;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 1px;
`;

/* Button + ticker at the bottom */
const BottomSection = styled.View`
  padding-horizontal: 24px;
`;

const GetStartedButton = styled.TouchableOpacity`
  width: 100%;
  padding-vertical: 17px;
  background-color: ${C.green};
  border-radius: 14px;
  align-items: center;
  margin-bottom: 16px;
`;

const GetStartedText = styled.Text`
  color: #061c24;
  font-family: Syne;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.3px;
`;

const TickerContainer = styled.View`
  padding-vertical: 10px;
  background-color: rgba(0, 0, 0, 0.6);
  align-items: center;
  margin-horizontal: -24px;
`;

const TickerText = styled.Text`
  font-family: JetBrains Mono;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.35);
  letter-spacing: 0.2px;
`;
