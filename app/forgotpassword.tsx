import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Dimensions } from "react-native";
import styled from "styled-components/native";

import { useAuth } from "@/components/AuthContext";
import { Ic } from "@/components/Icon";
import { C } from "@/constants/Colors";

const { height } = Dimensions.get("window");

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { Forgotpassword, error } = useAuth();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    Forgotpassword(email);
    setSubmitted(true);
  };

  return (
    <Screen
      contentContainerStyle={{
        flexGrow: 1,
        minHeight: height,
        position: "relative",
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

      <HeaderContainer>
        <LogoContainer>
          <Ic n="zap" sz={17} col="#000" />
        </LogoContainer>
        <HeaderTitle>PrepNG</HeaderTitle>
      </HeaderContainer>

      <ContentContainer>
        {/* <BackButton onPress={() => router.back()}>
          <Ic n="back" sz={16} col="rgba(255,255,255,0.65)" />
          <BackText>Back</BackText>
        </BackButton> */}

        <Title>Reset Password 🔑</Title>
        <Subtitle>Enter your email and we'll send a reset link</Subtitle>

        <FormContainer>
          {submitted ? (
            <SuccessMessage>
              Check your inbox — a reset link has been sent to {email}
            </SuccessMessage>
          ) : (
            <>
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

              <SubmitButton onPress={handleSubmit}>
                <SubmitButtonText>Send Reset Link</SubmitButtonText>
              </SubmitButton>
            </>
          )}
        </FormContainer>

        <LoginPrompt>
          Remembered it?{" "}
          <LoginLink onPress={() => router.replace("/login")}>Log in</LoginLink>
        </LoginPrompt>
      </ContentContainer>
    </Screen>
  );
}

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

const HeaderContainer = styled.View`
  position: absolute;
  top: 52px;
  left: 22px;
  flex-direction: row;
  align-items: center;
  gap: 9px;
  z-index: 10;
`;

const LogoContainer = styled.View`
  width: 33px;
  height: 33px;
  background-color: ${C.green};
  border-radius: 9px;
  align-items: center;
  justify-content: center;
`;

const HeaderTitle = styled.Text`
  font-family: Syne;
  font-weight: 800;
  font-size: 19px;
  color: #fff;
`;

const ContentContainer = styled.View`
  position: relative;
  flex: 1;
  z-index: 10;
  justify-content: center;
  padding-horizontal: 20px;
  padding-bottom: 60px;
  padding-top: 2px;
`;

const BackButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: 2px;
  margin-bottom: 28px;
`;

const BackText = styled.Text`
  font-family: DM Sans;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.65);
`;

const Title = styled.Text`
  align-self: center;
  font-family: Syne;
  font-weight: 800;
  font-size: 34px;
  color: #fff;
  margin-bottom: 5px;
  letter-spacing: -0.68px;
  line-height: 37.4px;
`;

const Subtitle = styled.Text`
  font-family: DM Sans;
  color: rgba(255, 255, 255, 0.45);
  align-self: center;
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

const SubmitButton = styled.TouchableOpacity`
  width: 100%;
  padding-vertical: 16px;
  background-color: ${C.green};
  border-radius: 12px;
  align-items: center;
`;

const SubmitButtonText = styled.Text`
  color: #061c24;
  font-size: 15px;
  font-weight: 600;
`;

const SuccessMessage = styled.Text`
  font-family: DM Sans;
  font-size: 14px;
  color: ${C.green};
  text-align: center;
  line-height: 22px;
`;

const LoginPrompt = styled.Text`
  text-align: center;
  margin-top: 18px;
  font-family: DM Sans;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.38);
`;

const LoginLink = styled.Text`
  color: ${C.green};
`;
