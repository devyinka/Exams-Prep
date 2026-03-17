import React from "react";

export function VideoPlayer({ videoId }: { videoId: string }) {
  return React.createElement("iframe", {
    src: `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`,
    width: "100%",
    height: "220",
    frameBorder: "0",
    allow:
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
    allowFullScreen: true,
    style: { borderRadius: 12, border: "none" },
  });
}
