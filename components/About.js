import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full px-6 py-11 font-serif md:px-12"
    >
      <div className="mb-8 text-center">
        <h2 className="font-serif text-5xl italic md:text-[68px] font-mediums">
          About
        </h2>
        <small className="block text-xl tracking-widest font-serif">
          MY BACKGROUND
        </small>
      </div>

      <div className="grid items-start gap-10 md:grid-cols-[2fr_3fr]">
        {/* Left: image */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl">
          <Image
            src="/image/profile.jpeg"
            alt="Muhammad Taha"
            fill
            sizes="(min-width: 768px) 384px, 90vw"
            className="object-cover"
          />
        </div>

        {/* Right: text */}
        <div className="space-y-5 text-left text-xl md:text-2xl font-serif">
          <p className="font-serif">
            I am{" "}
            <b className="font-semibold text-[#14144a]">Mechanical Engineer</b>{" "}
            raised in Boston, MA, with my{" "}
            <b className="font-semibold">BSME from Northeastern University</b>.
            I have professional experience in both the aerospace and robotics
            industries, with a focus in mechanical design, data analysis, and
            rapid prototyping.
          </p>
          <p>
            Starting February 2025, I will be working at{" "}
            <b className="font-semibold">GE Aerospace</b>, as part of the{" "}
            <b className="font-semibold">
              Edison Engineering Development Program
            </b>
            , contributing full-time to aircraft engine development, completing
            advanced courses in engineering, building core technical leadership
            skills, and working towards a masters degree.
          </p>
          <hr className="w-7 border-neutral-500" />
          <p>
            Over the past 5 years, I have gained valuable industry experience as
            a mechanical engineer at both a{" "}
            <b className="font-semibold">
              startup drone technology company called MatrixSpace
            </b>
            , and in the{" "}
            <b className="font-semibold">
              robotics/automation industry at Amazon Robotics
            </b>
            , where I was able to apply my formal education as a member of
            interdisciplinary teams of career engineers. Here I got accustomed
            to both the feel of a small company with dynamic timelines, and how
            to maximize my contribution to large scale programs at one of the
            worlds largest companies.
          </p>
        </div>
      </div>
    </section>
  );
}
