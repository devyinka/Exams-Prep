// Base file: TypeScript resolves types from here.
// Metro automatically picks VideoPlayer.native.tsx (iOS/Android)
// or VideoPlayer.web.tsx (web) at runtime.
import React from "react";
export function VideoPlayer({
  videoId,
}: {
  videoId: string;
}): React.ReactElement {
  return React.createElement(React.Fragment, null);
}
