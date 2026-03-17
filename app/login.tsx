import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Easing,
  Keyboard,
  TouchableOpacity,
  View,
} from "react-native";
import styled from "styled-components/native";

import { useAuth } from "@/components/AuthContext";
import { Ic } from "@/components/Icon";
import { C } from "@/constants/Colors";

const { height } = Dimensions.get("window");

export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const titleDrop = useRef(new Animated.Value(-72)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleScale = useRef(new Animated.Value(0.94)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(140),
      Animated.parallel([
        Animated.timing(titleDrop, {
          toValue: 0,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 520,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(titleScale, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [titleDrop, titleOpacity, titleScale]);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) return;
    Keyboard.dismiss();
    login(email, password).catch(console.error);
  };

  return (
    <Screen
      contentContainerStyle={{
        flexGrow: 1,
        minHeight: height,
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: "#000",
      }}
    >
      <BackgroundImage
        source={{
          uri: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=900&auto=format&fit=crop",
        }}
        resizeMode="cover"
      />
      <BackgroundOverlay />
      <AccentOverlay />

      {/* ── Top bar: back · logo · stats ── */}
      <TopBar>
        <TopBarLeft onPress={() => router.push("/onboarding")}>
          <Ic n="back" sz={16} col="rgba(255,255,255,0.65)" />
          <BackText>Back</BackText>
        </TopBarLeft>

        <TopBarCenter>{/* <HeaderTitle>PrepNG</HeaderTitle> */}</TopBarCenter>

        <StatsBadge>
          <StatsNumber>50K+</StatsNumber>
          <StatsLabel>Students</StatsLabel>
        </StatsBadge>
      </TopBar>

      <ContentContainer>
        <LogoContainer>
          <Ic n="zap" sz={17} col="#000" />
        </LogoContainer>
        <AnimatedTitle
          style={{
            opacity: titleOpacity,
            transform: [{ translateY: titleDrop }, { scale: titleScale }],
          }}
        >
          {"\n"}
          Wellcome back
        </AnimatedTitle>
        <Subtitle>Continue your JAMB & WAEC prep</Subtitle>

        <FormContainer>
          <View>
            <InputLabel>EMAIL</InputLabel>
            <InputContainer>
              <InputIcon>
                <Ic n="mail" sz={14} col={C.muted} />
              </InputIcon>
              <StyledTextInput
                value={email}
                onChangeText={setEmail}
                placeholder="student@example.com"
                placeholderTextColor={C.muted}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </InputContainer>
          </View>

          <View>
            <InputLabel>PASSWORD</InputLabel>
            <InputContainer>
              <InputIcon>
                <Ic n="lock" sz={14} col={C.muted} />
              </InputIcon>
              <PasswordInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={C.muted}
                secureTextEntry={!showPassword}
              />
              <PasswordToggle onPress={() => setShowPassword(!showPassword)}>
                <Ic n={showPassword ? "eyeoff" : "eye"} sz={14} col={C.muted} />
              </PasswordToggle>
            </InputContainer>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              marginTop: -4,
            }}
          >
            <TouchableOpacity onPress={() => router.push("/forgotpassword")}>
              <ForgotPassword>Forgot password?</ForgotPassword>
            </TouchableOpacity>
          </View>

          <LoginButton onPress={handleLogin} disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator color="#000" />
            ) : (
              <LoginButtonText>Log In</LoginButtonText>
            )}
          </LoginButton>

          <DividerContainer>
            <DividerLine />
            <DividerText>or</DividerText>
          </DividerContainer>

          <GuestButton onPress={() => router.replace("/(tabs)")}>
            <GuestButtonText>Continue as Guest</GuestButtonText>
          </GuestButton>
        </FormContainer>

        <SignupPrompt>
          No account?{" "}
          <SignupLink onPress={() => router.push("/signup")}>
            Create one free
          </SignupLink>
        </SignupPrompt>
      </ContentContainer>
    </Screen>
  );
}

const TopBar = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding-top: 52px;
  padding-horizontal: 20px;
  padding-bottom: 12px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  z-index: 20;
`;

const TopBarLeft = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: 5px;
  min-width: 64px;
`;

const TopBarCenter = styled.View`
  flex-direction: row;
  align-items: center;
  padding-top: 1px;
`;

const BackText = styled.Text`
  font-family: DM Sans;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.65);
`;

const Screen = styled.ScrollView`
  flex: 1;
  background-color: #000;
`;

const BackgroundImage = styled.Image`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  opacity: 0.6;
`;

const BackgroundOverlay = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background-color: rgba(4, 4, 4, 0.75);
`;

const AccentOverlay = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background-color: rgba(45, 212, 191, 0.04);
`;

const LogoContainer = styled.View`
  width: 33px;
  height: 33px;
  background-color: ${C.green};
  border-radius: 9px;
  align-items: center;
  justify-content: center;
  shadow-color: rgba(45, 212, 191, 0.45);
  shadow-offset: 0px 0px;
  shadow-opacity: 1;
  shadow-radius: 9px;
  place-self: center;
`;

const HeaderTitle = styled.Text`
  font-family: Syne;
  font-weight: 800;
  font-size: 19px;
  color: #fff;
  text-shadow-color: rgba(0, 0, 0, 0.6);
  text-shadow-offset: 0px 2px;
  text-shadow-radius: 5px;
`;

const StatsBadge = styled.View`
  background-color: rgba(0, 0, 0, 0.6);
  border-color: rgba(45, 212, 191, 0.25);
  border-width: 1px;
  border-radius: 12px;
  padding-horizontal: 14px;
  padding-vertical: 8px;
  align-items: center;
  min-width: 64px;
`;

const StatsNumber = styled.Text`
  font-family: Syne;
  font-weight: 800;
  font-size: 17px;
  color: ${C.green};
  line-height: 17px;
`;

const StatsLabel = styled.Text`
  font-family: DM Sans;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 2px;
`;

const ContentContainer = styled.View`
  position: relative;
  flex: 1;
  z-index: 10;
  justify-content: center;
  padding-horizontal: 20px;
  padding-top: 120px;
  padding-bottom: 36px;
`;

const AnimatedTitle = styled(Animated.Text)`
  align-self: center;
  font-family: Syne;
  font-weight: 800;
  font-size: 34px;
  color: #fff;
  margin-bottom: 5px;
  letter-spacing: -0.68px;
  line-height: 37.4px;
  text-shadow-color: rgba(0, 0, 0, 0.5);
  text-shadow-offset: 0px 2px;
  text-shadow-radius: 7px;
`;

const Subtitle = styled.Text`
  font-family: DM Sans;
  align-self: center;
  color: rgba(255, 255, 255, 0.45);
  font-size: 14px;
  margin-bottom: 22px;
`;

const FormContainer = styled.View`
  background-color: rgba(10, 10, 10, 0.88);
  border-color: rgba(255, 255, 255, 0.07);
  border-width: 1px;
  border-radius: 20px;
  padding-horizontal: 17px;
  padding-vertical: 20px;
  flex-direction: column;
  gap: 13px;
`;

const InputLabel = styled.Text`
  font-family: JetBrains Mono;
  font-size: 10px;
  color: ${C.muted};
  letter-spacing: 0.2px;
  margin-bottom: 6px;
`;

const InputContainer = styled.View`
  position: relative;
`;

const InputIcon = styled.View`
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-7px);
`;

const StyledTextInput = styled.TextInput`
  padding-left: 40px;
  padding-vertical: 14px;
  border-color: rgba(255, 255, 255, 0.1);
  border-width: 1px;
  border-radius: 10px;
  font-size: 15px;
  color: #fff;
  background-color: rgba(255, 255, 255, 0.05);
`;

const PasswordInput = styled(StyledTextInput)`
  padding-right: 42px;
`;

const PasswordToggle = styled.TouchableOpacity`
  position: absolute;
  right: 13px;
  top: 50%;
  transform: translateY(-7px);
`;

const ForgotPassword = styled.Text`
  font-size: 12px;
  color: ${C.green};
`;

const LoginButton = styled.TouchableOpacity`
  width: 100%;
  padding-vertical: 16px;
  background-color: ${C.green};
  border-radius: 12px;
  align-items: center;
`;

const LoginButtonText = styled.Text`
  color: #061c24;
  font-size: 15px;
  font-weight: 600;
`;

const DividerContainer = styled.View`
  position: relative;
  align-items: center;
`;

const DividerLine = styled.View`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.07);
`;

const DividerText = styled.Text`
  position: relative;
  background-color: rgba(10, 10, 10, 0.88);
  padding-horizontal: 12px;
  color: ${C.muted};
  font-family: DM Sans;
  font-size: 13px;
`;

const GuestButton = styled.TouchableOpacity`
  width: 100%;
  padding-vertical: 14px;
  border-color: rgba(255, 255, 255, 0.12);
  border-width: 1px;
  border-radius: 12px;
  align-items: center;
`;

const GuestButtonText = styled.Text`
  color: #fff;
  font-size: 14px;
  font-weight: 600;
`;

const SignupPrompt = styled.Text`
  text-align: center;
  margin-top: 18px;
  font-family: DM Sans;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.38);
`;

const SignupLink = styled.Text`
  color: ${C.green};
`;
