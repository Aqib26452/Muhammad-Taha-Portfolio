import Img from "./Img";

const logos = ["Northeastern University", "amazon robotics", "GE Aerospace", "MatrixSpace"];

// Chalti hui logo patti
export default function LogoStrip() {
  // List do dafa, taake patti bina rukay chalti rahe
  const allLogos = [...logos, ...logos];

  return (
    <div className="overflow-hidden py-4">
      <div className="flex w-max animate-marquee items-center gap-10 pr-10">
        {allLogos.map((name, index) => (
          <div key={index} className="flex items-center gap-10">
            <Img label={name} className="h-14 w-52" />

            {/* Button doosre logo ke baad, bilkul video ki tarah */}
            {name === "amazon robotics" && (
              <a href="#about" className="border border-neutral-500 px-4 py-2 text-lg hover:bg-neutral-500 hover:text-white">
                Click Here for 2 Minute Summary
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
