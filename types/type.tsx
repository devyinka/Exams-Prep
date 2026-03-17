import { Text as DefaultText, View as DefaultView } from "react-native";

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  error: string | null;
  setError: (error: string | null) => void;
  Forgotpassword: (email: string) => Promise<void>;
  // setForgot: (value: boolean) => void;
  // forgot: boolean;
  isLoading: boolean;
  hasCompletedOnboarding: boolean;
  completeOnboarding: () => Promise<void>;
}

// ─── Components ──────────────────────────────────────────────────────────────

export interface AvaProps {
  /** Single character (or short string) used as initials */
  name: string;
  /** Diameter in pixels */
  sz: number;
  /** Two hex/rgb colors [start, end] for the gradient */
  grad: [string, string];
}

export interface IconProps {
  /** Icon key — see iconMap in Icon.tsx */
  n: string;
  /** Size in pixels */
  sz: number;
  /** Tint / fill color */
  col: string;
}

// ─── Theme (Themed.tsx) ───────────────────────────────────────────────────────

export type ThemeProps = {
  lightColor?: string;
  darkColor?: string;
};

export type TextProps = ThemeProps & DefaultText["props"];
export type ViewProps = ThemeProps & DefaultView["props"];
