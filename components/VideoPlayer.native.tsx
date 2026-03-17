import React from "react";
import { Dimensions } from "react-native";
import { WebView } from "react-native-webview";

const SW = Dimensions.get("window").width;

export function VideoPlayer({ videoId }: { videoId: string }) {
  return (
    <WebView
      source={{
        uri: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`,
      }}
      style={{ width: SW - 104, height: 220, borderRadius: 12 }}
      allowsFullscreenVideo
      javaScriptEnabled
      mediaPlaybackRequiresUserAction={false}
      allowsInlineMediaPlayback
    />
  );
}
