import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Easing,
  Keyboard,
  View,
} from "react-native";
import styled from "styled-components/native";

import { useAuth } from "@/components/AuthContext";
import { Ic } from "@/components/Icon";
import { C } from "@/constants/Colors";

const { height } = Dimensions.get("window");

export default function SignupScreen() {
  const router = useRouter();
  const { signup, isLoading, error } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const prepareSlide = useRef(new Animated.Value(-92)).current;
  const prepareOpacity = useRef(new Animated.Value(0)).current;
  const prepareScale = useRef(new Animated.Value(0.94)).current;
  const successSlide = useRef(new Animated.Value(-132)).current;
  const successOpacity = useRef(new Animated.Value(0)).current;
  const successScale = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(180),
      Animated.parallel([
        Animated.timing(prepareSlide, {
          toValue: 0,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(prepareOpacity, {
          toValue: 1,
          duration: 520,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(prepareScale, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(140),
      Animated.parallel([
        Animated.timing(successSlide, {
          toValue: 0,
          duration: 760,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(successOpacity, {
          toValue: 1,
          duration: 560,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(successScale, {
          toValue: 1,
          duration: 760,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [
    prepareOpacity,
    prepareScale,
    prepareSlide,
    successOpacity,
    successScale,
    successSlide,
  ]);

  const handleSignup = () => {
    if (!name.trim() || !email.trim() || !password.trim()) return;
    Keyboard.dismiss();
    signup(email, password, name).catch(console.error);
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
          uri: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&auto=format&fit=crop",
        }}
        resizeMode="cover"
      />
      <BackgroundOverlay />
      <AccentOverlay />

      {/* single top bar: back | logo | spacer */}
      <TopBar>
        <TopBarLeft onPress={() => router.push("/login")}>
          <Ic n="back" sz={16} col="rgba(255,255,255,0.65)" />
          <BackText>Back</BackText>
        </TopBarLeft>
        <HeaderLogo>
          <LogoIcon>
            <Ic n="zap" sz={16} col="#000" />
          </LogoIcon>
          {/* <HeaderTitle>PrepNG</HeaderTitle> */}
        </HeaderLogo>
        <TopBarSpacer />
      </TopBar>

      <ContentContainer>
        {/* <FeaturesContainer>
          {[
            ["🎯", "JAMB prep"],
            ["📝", "WAEC prep"],
            ["🤖", "AI Tutor"],
            ["📚", "Private Tutor"],
            ["📚", "Study Materials"],
            ["💡", "Study Tips"],
            ["🏆", "Leaderboard"],
          ].map(([emoji, label]) => (
            <FeatureBadge key={label}>
              <EmojiText>{emoji}</EmojiText>
              <FeatureText>{label}</FeatureText>
            </FeatureBadge>
          ))}
        </FeaturesContainer> */}
        <Title>
          <AnimatedTitleLine
            style={{
              opacity: prepareOpacity,
              transform: [
                { translateX: prepareSlide },
                { scale: prepareScale },
              ],
            }}
          >
            Start preparing 🚀
          </AnimatedTitleLine>
          <AnimatedTitleLine
            style={{
              opacity: successOpacity,
              transform: [
                { translateX: successSlide },
                { scale: successScale },
              ],
            }}
            accent
          >
            for your Success
          </AnimatedTitleLine>
        </Title>
        <Subtitle>Free to start. No credit card needed.</Subtitle>

        <FormContainer>
          {[
            {
              label: "FULL NAME",
              value: name,
              setValue: setName,
              keyboardType: "default",
              icon: "user",
              placeholder: "Adewale Johnson",
            },
            {
              label: "EMAIL",
              value: email,
              setValue: setEmail,
              keyboardType: "email-address",
              icon: "mail",
              placeholder: "adewale@example.com",
            },
            {
              label: "PASSWORD",
              value: password,
              setValue: setPassword,
              keyboardType: "default",
              icon: "lock",
              placeholder: "Create a strong password",
              isPassword: true,
            },
          ].map(
            ({
              label,
              value,
              setValue,
              keyboardType,
              icon,
              placeholder,
              isPassword,
            }) => (
              <View key={label}>
                <InputLabel>{label}</InputLabel>
                <InputContainer>
                  <InputIcon>
                    <Ic n={icon} sz={14} col={C.muted} />
                  </InputIcon>
                  {isPassword ? (
                    <PasswordInput
                      value={value}
                      onChangeText={setValue}
                      placeholder={placeholder}
                      placeholderTextColor={C.muted}
                      keyboardType={keyboardType as any}
                      autoCapitalize="none"
                      secureTextEntry={!showPassword}
                    />
                  ) : (
                    <StyledTextInput
                      value={value}
                      onChangeText={setValue}
                      placeholder={placeholder}
                      placeholderTextColor={C.muted}
                      keyboardType={keyboardType as any}
                      autoCapitalize="none"
                    />
                  )}
                  {isPassword && (
                    <PasswordToggle
                      onPress={() => setShowPassword(!showPassword)}
                    >
                      <Ic
                        n={showPassword ? "eyeoff" : "eye"}
                        sz={14}
                        col={C.muted}
                      />
                    </PasswordToggle>
                  )}
                </InputContainer>
              </View>
            ),
          )}

          <SignupButton onPress={handleSignup} disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator color="#000" />
            ) : (
              <SignupButtonText>Create Free Account</SignupButtonText>
            )}
          </SignupButton>
          {error ? <ErrorText>{error}</ErrorText> : null}
        </FormContainer>

        <LoginPrompt>
          Already have an account?{" "}
          <LoginLink onPress={() => router.push("/login")}>Log in</LoginLink>
        </LoginPrompt>
      </ContentContainer>
    </Screen>
  );
}

const Screen = styled.ScrollView`
  flex: 1;
  background-color: #000;
`;

const ErrorText = styled.Text`
  color: #ff4d4d;
  font-family: DM Sans;
  font-size: 13px;
  text-align: center;
  margin-top: 10px;
`;

const BackgroundImage = styled.Image`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  opacity: 0.55;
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

const TopBar = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding-top: 62px;
  padding-horizontal: 20px;
  padding-bottom: 0px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  z-index: 20;
`;

const TopBarLeft = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: 5px;
  min-width: 72px;
`;

const TopBarSpacer = styled.View`
  min-width: 72px;
`;

const BackText = styled.Text`
  color: rgba(255, 255, 255, 0.65);
  font-family: DM Sans;
  font-size: 14px;
`;

const HeaderLogo = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 9px;
`;

const LogoIcon = styled.View`
  width: 30px;
  height: 30px;
  background-color: ${C.green};
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  shadow-color: rgba(45, 212, 191, 0.45);
  shadow-offset: 0px 0px;
  shadow-opacity: 1;
  shadow-radius: 8px;
  elevation: 5;
`;

const HeaderTitle = styled.Text`
  font-family: Syne;
  font-weight: 800;
  font-size: 18px;
  color: #fff;
  text-shadow-color: rgba(0, 0, 0, 0.5);
  text-shadow-offset: 0px 2px;
  text-shadow-radius: 4px;
`;

const FeaturesContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
`;

const FeatureBadge = styled.View`
  background-color: rgba(0, 0, 0, 0.65);
  border-color: rgba(255, 255, 255, 0.1);
  border-width: 1px;
  border-radius: 999px;
  padding-horizontal: 13px;
  padding-vertical: 6px;
  flex-direction: row;
  align-items: center;
  gap: 6px;
`;

const FeatureText = styled.Text`
  font-family: DM Sans;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
`;

const EmojiText = styled.Text`
  font-size: 14px;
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

const Title = styled.View`
  align-items: center;
  margin-bottom: 4px;
`;

const AnimatedTitleLine = styled(Animated.Text)<{ accent?: boolean }>`
  text-align: center;
  font-family: Syne;
  font-weight: 800;
  font-size: 30px;
  color: ${(props) => (props.accent ? C.green : "#fff")};
  letter-spacing: -0.6px;
  line-height: 33px;
  text-shadow-color: rgba(0, 0, 0, 0.5);
  text-shadow-offset: 0px 2px;
  text-shadow-radius: 6px;
`;

const Subtitle = styled.Text`
  text-align: center;
  font-family: DM Sans;
  color: rgba(255, 255, 255, 0.42);
  font-size: 14px;
  margin-bottom: 18px;
`;

const FormContainer = styled.View`
  background-color: rgba(10, 10, 10, 0.88);
  border-color: rgba(255, 255, 255, 0.07);
  border-width: 1px;
  border-radius: 20px;
  padding-horizontal: 17px;
  padding-vertical: 18px;
  flex-direction: column;
  gap: 12px;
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

const SignupButton = styled.TouchableOpacity`
  width: 100%;
  padding-vertical: 16px;
  background-color: ${C.green};
  border-radius: 12px;
  align-items: center;
  margin-top: 2px;
`;

const SignupButtonText = styled.Text`
  color: #061c24;
  font-size: 15px;
  font-weight: 600;
`;

const LoginPrompt = styled.Text`
  text-align: center;
  margin-top: 16px;
  font-family: DM Sans;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.38);
`;

const LoginLink = styled.Text`
  color: ${C.green};
`;
