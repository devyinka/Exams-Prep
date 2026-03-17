import { useAuth } from "@/components/AuthContext";
import { C } from "@/constants/Colors";
import { useRouter } from "expo-router";
import React from "react";
import styled from "styled-components/native";

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  return (
    <Container>
      <Logo>⚡</Logo>
      <Title>PrepNG</Title>
      <Subtitle>Welcome back{user?.email ? `, ${user.email}` : ""}!</Subtitle>
      <Hint>Your dashboard is coming soon.</Hint>
      <LogoutBtn onPress={handleLogout}>
        <LogoutText>Log out</LogoutText>
      </LogoutBtn>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: ${C.bg};
  align-items: center;
  justify-content: center;
  padding-horizontal: 24px;
`;

const Logo = styled.Text`
  font-size: 52px;
  margin-bottom: 12px;
`;

const Title = styled.Text`
  font-family: Syne;
  font-weight: 800;
  font-size: 38px;
  color: ${C.text};
  letter-spacing: -0.76px;
`;

const Subtitle = styled.Text`
  font-family: DM Sans;
  font-size: 15px;
  color: ${C.muted};
  margin-top: 8px;
  text-align: center;
`;

const Hint = styled.Text`
  font-family: JetBrains Mono;
  font-size: 11px;
  color: ${C.sub};
  margin-top: 24px;
  letter-spacing: 0.3px;
`;

const LogoutBtn = styled.TouchableOpacity`
  margin-top: 40px;
  padding-horizontal: 24px;
  padding-vertical: 12px;
  border-width: 1px;
  border-color: ${C.border};
  border-radius: 10px;
`;

const LogoutText = styled.Text`
  font-family: DM Sans;
  font-size: 13px;
  color: ${C.muted};
`;
