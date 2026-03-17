import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Dimensions } from "react-native";
import styled from "styled-components/native";

import { useAuth } from "@/components/AuthContext";
import { Ava } from "@/components/Avatar";
import { Ic } from "@/components/Icon";
import { C, ONBOARD, TUTORS } from "@/constants/Colors";

const { height } = Dimensions.get("window");

const Screen = styled.ScrollView`
  flex: 1;
  background-color: ${C.bg};
`;

const SkipButton = styled.Text`
  color: ${C.muted};
`;

const DotsContainer = styled.View`
  flex-direction: row;
  gap: 6px;
  margin-bottom: 32px;
`;

const DotWrapper = styled.TouchableOpacity`
  padding-vertical: 10px;
  padding-horizontal: 4px;
`;

const DotBar = styled.View<{ active: boolean; accent: string }>`
  height: 3px;
  border-radius: 2px;
  background-color: ${(props) => (props.active ? props.accent : C.sub)};
  width: ${(props) => (props.active ? 36 : 14)}px;
`;

const GraphicContainer = styled.View`
  margin-bottom: 20px;
`;

const ContentContainer = styled.View`
  margin-bottom: 4px;
`;

const TagContainer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  padding-horizontal: 8px;
  padding-vertical: 4px;
  background-color: rgba(0, 255, 135, 0.1);
  border-radius: 6px;
  margin-bottom: 14px;
  align-self: flex-start;
`;

const TagText = styled.Text`
  font-size: 11px;
  color: ${C.green};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Title = styled.Text<{ accent: string }>`
  font-family: Syne;
  font-weight: 800;
  font-size: 36px;
  color: ${C.text};
  line-height: 39.6px;
  letter-spacing: -0.72px;
  margin-bottom: 12px;
`;

const Body = styled.Text`
  font-family: DM Sans;
  font-size: 15px;
  color: ${C.muted};
  line-height: 24.75px;
  max-width: 310px;
`;

const ContinueButton = styled.TouchableOpacity<{ accent: string }>`
  width: 100%;
  padding-vertical: 17px;
  background-color: ${(props) => props.accent};
  border-radius: 12px;
  align-items: center;
  margin-top: 24px;
`;

const ContinueText = styled.Text`
  color: #000;
  font-size: 15px;
  font-weight: 600;
`;

const LoginLink = styled.Text`
  color: ${C.muted};
  font-size: 13px;
  text-align: center;
  margin-top: 12px;
`;

const ExamGraphicContainer = styled.View`
  background-color: ${C.card};
  border-color: ${C.border};
  border-width: 1px;
  border-radius: 16px;
  padding: 18px;
  width: 100%;
  max-width: 300px;
  align-self: center;
`;

const ExamHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
`;

const ExamTitle = styled.Text`
  font-family: JetBrains Mono;
  font-size: 11px;
  color: ${C.green};
  font-weight: 700;
`;

const ExamTimer = styled.Text`
  font-family: JetBrains Mono;
  font-size: 13px;
  color: ${C.amber};
  font-weight: 700;
`;

const ProgressBar = styled.View`
  height: 3px;
  background-color: ${C.sub};
  border-radius: 2px;
  margin-bottom: 14px;
  overflow: hidden;
`;

const ProgressFill = styled.View`
  width: 50%;
  height: 100%;
  background-color: ${C.green};
  border-radius: 2px;
`;

const Option = styled.View<{ selected: boolean }>`
  padding-horizontal: 12px;
  padding-vertical: 9px;
  background-color: ${(props) =>
    props.selected ? "rgba(0,255,135,0.07)" : C.card2};
  border-color: ${(props) => (props.selected ? C.green : C.border)};
  border-width: 1px;
  border-radius: 8px;
  margin-bottom: 7px;
  flex-direction: row;
  gap: 10px;
  align-items: center;
`;

const OptionLetter = styled.Text<{ selected: boolean }>`
  font-family: JetBrains Mono;
  font-size: 11px;
  color: ${(props) => (props.selected ? C.green : C.muted)};
  font-weight: 700;
`;

const OptionText = styled.Text<{ selected: boolean }>`
  font-family: DM Sans;
  font-size: 13px;
  color: ${(props) => (props.selected ? C.text : C.muted)};
`;

const ExamGraphic = () => (
  <ExamGraphicContainer>
    <ExamHeader>
      <ExamTitle>JAMB · Q4 of 8</ExamTitle>
      <ExamTimer>03:47</ExamTimer>
    </ExamHeader>
    <ProgressBar>
      <ProgressFill />
    </ProgressBar>
    <SkeletonLine width="88%" marginBottom={6} />
    <SkeletonLine width="60%" marginBottom={16} />
    {(
      [
        ["A", "8x − 9", true],
        ["B", "8x − 3", false],
        ["C", "5x − 9", false],
        ["D", "8x + 9", false],
      ] as [string, string, boolean][]
    ).map(([l, t, sel]) => (
      <Option key={l} selected={sel}>
        <OptionLetter selected={sel}>{l}</OptionLetter>
        <OptionText selected={sel}>{t}</OptionText>
      </Option>
    ))}
  </ExamGraphicContainer>
);

function BackgroundCard({
  source,
  children,
}: {
  source: number;
  children: React.ReactNode;
}) {
  return (
    <BackgroundCardShell>
      <BackgroundCardImage source={source} resizeMode="cover" />
      {children}
    </BackgroundCardShell>
  );
}

const AIGraphic = () => (
  <AIContainer>
    <BackgroundCard source={require("../assets/images/Robot-Teach.png")}>
      <AIOverlay>
        {[
          {
            u: true,
            t: "You are wellcome my name is PrepAI, am your study budie, and am here to guide you🎯",
          },
          { u: false, t: "How do I solve simultaneous equations?" },
          {
            u: true,
            t: "Use elimination or substitution! For elimination, match coefficients then add/subtract. Want a worked example? 🎯",
          },
          { u: false, t: "Yes! Show me with numbers" },
        ].map((m, i) => (
          <MessageContainer key={i} user={m.u}>
            <MessageBubble user={m.u}>
              <MessageText>{m.t}</MessageText>
            </MessageBubble>
          </MessageContainer>
        ))}
        <InputContainer>
          <InputBar />
          <SendButton>
            <Ic n="send" sz={8} col="#000" />
          </SendButton>
        </InputContainer>
      </AIOverlay>
    </BackgroundCard>
  </AIContainer>
);

const AIContainer = styled.View`
  width: 100%;
  max-width: 300px;
  align-self: center;
  flex-direction: column;
  gap: 10px;
`;

const MessageContainer = styled.View<{ user: boolean }>`
  flex-direction: ${(props) => (props.user ? "row-reverse" : "row")};
  justify-content: ${(props) => (props.user ? "flex-end" : "flex-start")};
`;

const MessageBubble = styled.View<{ user: boolean }>`
  max-width: 82%;
  padding-horizontal: 13px;
  padding-vertical: 10px;
  background-color: ${(props) =>
    props.user ? "rgba(255,184,0,0.07)" : C.green};
  margin-left: ${(props) => (props.user ? "" : 50)};
  border-color: ${(props) => (props.user ? "rgba(255,184,0,0.2)" : C.border)};
  border-width: 1px;
  border-top-left-radius: ${(props) => (props.user ? 14 : 3)}px;
  border-top-right-radius: ${(props) => (props.user ? 3 : 14)}px;
  border-bottom-left-radius: 14px;
  border-bottom-right-radius: 14px;
  margin-bottom: 0;
`;

const MessageText = styled.Text`
  font-family: DM Sans;
  font-size: 13px;
  color: white;
  line-height: 20.8px;
`;

const InputContainer = styled.View`
  flex-direction: row;
  gap: 8px;
  padding-horizontal: 10px;
  padding-vertical: 8px;
  background-color: ${C.card};
  border-color: ${C.border};
  border-width: 1px;
  border-radius: 10px;
  align-items: center;
`;

const InputBar = styled.View`
  flex: 1;
  height: 8px;
  background-color: ${C.sub};
  border-radius: 4px;
`;

const SendButton = styled.View`
  width: 26px;
  height: 26px;
  background-color: ${C.green};
  border-radius: 7px;
  align-items: center;
  justify-content: center;
`;

const BackgroundCardShell = styled.View`
  width: 100%;
  min-height: 250px;
  border-radius: 18px;
  overflow: hidden;
  border-width: 1px;
  border-color: ${C.border};
  justify-content: flex-end;
`;

const BackgroundCardImage = styled.Image`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;

const AIOverlay = styled.View`
  padding: 12px;
  gap: 10px;
  background-color: rgba(0, 0, 0, 0.28);
`;

const LiveGraphic = () => (
  <BackgroundCard source={require("../assets/images/Teacher.png")}>
    <AIOverlay>
      <LiveContainer>
        {TUTORS.slice(0, 3).map((t, i) => (
          <TutorCard key={i}>
            <Ava
              name={t.name[0]}
              sz={36}
              grad={
                (
                  [
                    [C.green, "#00a855"],
                    [C.amber, "#e06000"],
                    [C.blue, "#1d4ed8"],
                  ] as [string, string][]
                )[i]
              }
            />
            <TutorInfo>
              <TutorName>{t.name.split(" ").slice(0, 2).join(" ")}</TutorName>
              <TutorSubject>{t.subj}</TutorSubject>
            </TutorInfo>
            <TutorMeta>
              <TutorPrice>₦{t.price.toLocaleString()}</TutorPrice>
              <StatusContainer>
                <StatusDot online={t.online} />
                <StatusText online={t.online}>
                  {t.online ? "Online" : "Away"}
                </StatusText>
              </StatusContainer>
            </TutorMeta>
          </TutorCard>
        ))}
      </LiveContainer>
    </AIOverlay>
  </BackgroundCard>
);

const LiveContainer = styled.View`
  width: 100%;
  max-width: 300px;
  align-self: center;
  flex-direction: column;
  gap: 9px;
`;

const TutorCard = styled.View`
  background-color: ${C.card};
  border-color: ${C.border};
  border-width: 1px;
  border-radius: 13px;
  padding-horizontal: 13px;
  padding-vertical: 12px;
  flex-direction: row;
  gap: 11px;
  align-items: center;
`;

const TutorInfo = styled.View`
  flex: 1;
`;

const TutorName = styled.Text`
  font-family: Syne;
  font-weight: 700;
  font-size: 13px;
  color: ${C.text};
`;

const TutorSubject = styled.Text`
  font-family: DM Sans;
  font-size: 11px;
  color: ${C.muted};
`;

const TutorPrice = styled.Text`
  font-family: JetBrains Mono;
  font-size: 12px;
  color: ${C.green};
  font-weight: 700;
`;

const StatusContainer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
`;

const StatusDot = styled.View<{ online: boolean }>`
  width: 5px;
  height: 5px;
  border-radius: 2.5px;
  background-color: ${(props) => (props.online ? "#22c55e" : C.muted)};
`;

const StatusText = styled.Text<{ online: boolean }>`
  font-family: DM Sans;
  font-size: 10px;
  color: ${(props) => (props.online ? "#22c55e" : C.muted)};
`;
const Graphics = [ExamGraphic, AIGraphic, LiveGraphic];

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding } = useAuth();
  const [slide, setSlide] = useState(0);
  const sl = ONBOARD[slide];
  const Graphic = Graphics[slide];

  const handleSkipOrFinish = () => {
    completeOnboarding();
    router.replace("/wellcome" as any);
  };

  return (
    <Screen
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "space-between",
        paddingHorizontal: 22,
        paddingBottom: 32,
        paddingTop: 50,
      }}
    >
      <TopSection>
        <SkipRow>
          <SkipTouchable onPress={handleSkipOrFinish}>
            <SkipButton>Skip</SkipButton>
          </SkipTouchable>
        </SkipRow>
        <DotsContainer>
          {ONBOARD.map((_, i) => (
            <DotWrapper key={i} onPress={() => setSlide(i)}>
              <DotBar active={i === slide} accent={sl.accent} />
            </DotWrapper>
          ))}
        </DotsContainer>
        <GraphicContainer>
          <Graphic />
        </GraphicContainer>
        <ContentContainer>
          <TagContainer>
            <Ic n={sl.icon} sz={11} col={C.green} />
            <TagText>{sl.tag}</TagText>
          </TagContainer>
          <Title accent={sl.accent}>
            {sl.h.split("\n").map((line, i) => (
              <React.Fragment key={i}>
                {i === sl.h.split("\n").length - 1 ? (
                  <AccentSpan accent={sl.accent}>{line}</AccentSpan>
                ) : (
                  line
                )}
                {i < sl.h.split("\n").length - 1 && "\n"}
              </React.Fragment>
            ))}
          </Title>
          <Body>{sl.body}</Body>
        </ContentContainer>
      </TopSection>
      <BottomSection>
        <ContinueButton
          accent={sl.accent}
          onPress={() =>
            slide < 2 ? setSlide((s) => s + 1) : handleSkipOrFinish()
          }
        >
          <ContinueText>
            {slide < 2 ? "Continue →" : "Get Started →"}
          </ContinueText>
        </ContinueButton>
        {slide === 2 && (
          <LoginLinkBtn onPress={() => router.push("/login")}>
            <LoginLink>Already have an account? Log in</LoginLink>
          </LoginLinkBtn>
        )}
      </BottomSection>
    </Screen>
  );
}

const SkeletonLine = styled.View<{ width: string; marginBottom: number }>`
  height: 8px;
  background-color: ${C.sub};
  border-radius: 4px;
  margin-bottom: ${(p) => p.marginBottom}px;
  width: ${(p) => p.width};
`;

const TutorMeta = styled.View`
  align-items: flex-end;
`;

const SkipRow = styled.View`
  flex-direction: row;
  justify-content: flex-end;
  margin-bottom: 24px;
`;

const SkipTouchable = styled.TouchableOpacity``;

const AccentSpan = styled.Text<{ accent: string }>`
  color: ${(p) => p.accent};
`;

const LoginLinkBtn = styled.TouchableOpacity`
  width: 100%;
  align-items: center;
`;

const TopSection = styled.View``;

const BottomSection = styled.View`
  margin-top: 24px;
`;
