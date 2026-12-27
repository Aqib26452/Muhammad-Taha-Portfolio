import Image from "next/image";
import ProfileRing from "./styleSet/profileRing";
// import bgImage from "../public/image/imgbg.jpeg";
import LinkedIn from "./LinkedIn";

export default function Hero() {
  return (
    <header className="grid min-h-screen text-white md:grid-cols-[3fr_1fr]">
      <div className="fixed left-0 top-0 -z-10 h-screen w-full md:w-3/4">
        <Image
          src="/image/imgbg.jpeg"
          alt="Workshop photo"
          fill
          priority
          className="object-cover grayscale"
        />
      </div>
      <div className="self-end pb-[8vh] text-center font-serif text-white">
        <h1 className="text-[clamp(48px,8.5vw,128px)] font-semibold leading-none">
          Muhammad Taha
        </h1>
        <p className="mt-1 text-[clamp(16px,1.8vw,24px)] font-normal">
          Mechanical Design Engineer | Aerospace/Robotics Enthusiast | Creator
        </p>
      </div>
      <aside className="flex flex-col items-center justify-end gap-8 pb-[12vh]">
        <ProfileRing />
        <LinkedIn />
      </aside>
    </header>
  );
}
