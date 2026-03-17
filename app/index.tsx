import { useAuth } from "@/components/AuthContext";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";

export default function Index() {
  const router = useRouter();
  const { isLoading, user, hasCompletedOnboarding } = useAuth();
  const initialRouted = useRef(false);

  useEffect(() => {
    if (isLoading) return;
    if (initialRouted.current) return;
    initialRouted.current = true;
    if (user) {
      router.replace("/(tabs)");
    } else if (hasCompletedOnboarding) {
      router.replace("/wellcome" as any);
    } else {
      router.replace("/splash");
    }
  }, [isLoading, user, hasCompletedOnboarding]);

  return null;
}
