import { SymbolView } from "expo-symbols";
import React from "react";

import { IconProps } from "@/types/type";

export const Ic: React.FC<IconProps> = ({ n, sz, col }) => {
  // Map icon names to expo-symbols names
  const iconMap: { [key: string]: string } = {
    zap: "bolt.fill",
    book: "book.fill",
    brain: "brain.head.profile",
    users: "person.2.fill",
    mail: "envelope.fill",
    lock: "lock.fill",
    eye: "eye.fill",
    eyeoff: "eye.slash.fill",
    back: "chevron.left",
    user: "person.fill",
    send: "paperplane.fill",
    trophy: "trophy.fill",
    target: "target",
    award: "rosette",
  };

  const symbolName = iconMap[n] || "questionmark";

  return <SymbolView name={symbolName as any} size={sz} tintColor={col} />;
};
