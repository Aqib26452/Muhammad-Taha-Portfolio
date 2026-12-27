"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
// import profile from "/image/profile.jpeg";

export default function ProfileRing() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="aspect-square w-4/5 max-w-100">
      <div
        className={
          scrolled ? "fixed bottom-4 left-4 z-50 size-24" : "size-full"
        }
      >
        <div className="animate-float relative size-full rounded-full p-1.5">
          {/* Ghoomne wali line */}
          <div className="absolute inset-0 animate-spin rounded-full bg-conic from-transparent via-sky-400 to-white [animation-duration:3s]" />

          {/* Profile picture */}
          <Image
            src="/image/profile.jpeg"
            alt="Profile photo"
            width={300}
            height={300}
            priority
            className="relative size-full rounded-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
