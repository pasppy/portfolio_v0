"use client";

import { useState } from "react";

const GITHUB_AVATAR_URL = "https://avatars.githubusercontent.com/pasppy";

export default function UserImage({ className = "" }) {
  const [src, setSrc] = useState(GITHUB_AVATAR_URL);
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={src}
      alt="Nayedul Alam (pasppy) — Web Developer portrait"
      width={300}
      height={322}
      fetchPriority="high"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (src !== "/blur.png") {
          setSrc("/blur.png");
        }
      }}
      className={`h-full w-full object-cover transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-80"
      } ${className}`}
    />
  );
}
