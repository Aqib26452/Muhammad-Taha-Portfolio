import Image from "next/image";
import ProfileRing from "./styleSet/profileRing";
import LinkedIn from "./LinkedIn";

const TAGLINE =
  "Mechanical Design Engineer. Let's design for efficiency, build for longevity, and engineer for tomorrow.";

const CSS = `
  .reveal-char { opacity: 0; animation: show-char 0.2s forwards; }
  @keyframes show-char { to { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .reveal-char { opacity: 1; animation: none; }
  }
`;

export default function Hero() {
  let i = 0;

  return (
    <header className="grid min-h-dvh text-white md:grid-cols-[3fr_1fr]">
      <style>{CSS}</style>

      {/* Background image */}
      <div className="fixed left-0 top-0 -z-10 h-dvh w-full md:w-3/4">
        <Image
          src="/image/imgbg.jpeg"
          alt="Workshop photo"
          fill
          priority
          sizes="(min-width: 768px) 75vw, 100vw"
          className="object-cover grayscale md:object-fill"
        />
      </div>

      {/* Name and tagline */}
      <div className="min-w-0 self-end px-4 pb-8 text-center font-serif text-white md:pb-[11vh]">
        <h1 className="text-[clamp(40px,8.5vw,128px)] font-semibold leading-none">
          Muhammad Taha
        </h1>
        <p className="mt-1 text-[clamp(16px,1.8vw,24px)] font-normal">
          <span className="sr-only">{TAGLINE}</span>
          <span aria-hidden="true">
            {TAGLINE.split(" ").map((word, w) => (
              <span key={w}>
                <span className="inline-block">
                  {[...word].map((ch, c) => (
                    <span
                      key={c}
                      className="reveal-char"
                      style={{ animationDelay: `${0.3 + i++ * 0.04}s` }}
                    >
                      {ch}
                    </span>
                  ))}
                </span>{" "}
              </span>
            ))}
          </span>
        </p>
      </div>

      {/* Profile ring and LinkedIn */}
      <div className="flex min-w-0 flex-col items-center justify-center gap-6 px-4 pb-8 md:h-full md:gap-0 md:pb-0">
        <div className="flex items-center justify-center gap-8 md:mt-30 md:h-full">
          <ProfileRing />
        </div>
        <div className="flex items-end justify-end md:mb-15 md:h-full">
          <LinkedIn />
        </div>
      </div>
    </header>
  );
}
