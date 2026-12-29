import Img from "./Img";

const logos = ["NUST", "amazon robotics", "GE Aerospace", "MatrixSpace"];

// Chalti hui logo patti
export default function LogoStrip() {
  // List do dafa, taake patti bina rukay chalti rahe
  const allLogos = [...logos, ...logos];

  return (
    <div className="w-full overflow-hidden border-y border-neutral-300 py-6 font-sans">
      <div className="flex w-max animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused] motion-reduce:animate-none md:gap-16 md:pr-16">
        {allLogos.map((name, index) => (
          <div key={index} className="flex items-center gap-10 md:gap-16">
            <Img label={name} className="h-10 w-36 md:h-14 md:w-52" />

            {name === "amazon robotics" && (
              <a
                href="#about"
                className="whitespace-nowrap border border-neutral-500 px-4 py-2 text-base tracking-widest text-[#14144a] transition-colors hover:bg-[#14144a] hover:text-white md:text-lg"
              >
                Click Here for 2 Minute Summary
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
