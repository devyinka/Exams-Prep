import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text } from "react-native";

import { AvaProps } from "@/types/type";

export const Ava: React.FC<AvaProps> = ({ name, sz, grad }) => {
  return (
    <LinearGradient
      colors={grad}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.container,
        { width: sz, height: sz, borderRadius: sz / 2 },
      ]}
    >
      <Text style={[styles.text, { fontSize: sz * 0.4 }]}>
        {name.toUpperCase()}
      </Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#fff",
    fontWeight: "bold",
  },
});
