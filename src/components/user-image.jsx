"use client";

import { useEffect, useState } from "react";

export default function UserImage({ className = "" }) {
  const [src, setSrc] = useState("/blur.png");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchUser = async () => {
      try {
        const res = await fetch("https://api.github.com/users/pasppy");
        if (!res.ok) return;
        const user = await res.json();
        if (active && user?.avatar_url) {
          setSrc(user.avatar_url);
        }
      } catch {
        // Keep fallback image if offline or rate-limited
      }
    };
    fetchUser();
    return () => {
      active = false;
    };
  }, []);

  return (
    <img
      src={src}
      alt="Nayedul Alam"
      onLoad={() => setLoaded(true)}
      className={`h-full w-full object-cover transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-80"
      } ${className}`}
    />
  );
}
