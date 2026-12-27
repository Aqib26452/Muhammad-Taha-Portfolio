export default function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full px-12 py-11 text-center [&>p]:mb-5"
    >
      <div className="mb-8 inline-block">
        <h2 className=" font-serif text-[68px] italic">About</h2>
        <small className="block  text-xl text-center tracking-widest">
          MY BACKGROUND
        </small>
      </div>
      <p className="indent-12 text-2xl ">
        I am <b className="font-semibold text-[#14144a]">Mechanical Engineer</b>{" "}
        raised in Boston, MA, with my{" "}
        <b className="font-semibold">BSME from Northeastern University</b>. I
        have professional experience in both the aerospace and robotics
        industries, with a focus in mechanical design, data analysis, and rapid
        prototyping.
      </p>
      <p className="text-2xl ">
        Starting February 2025, I will be working at{" "}
        <b className="font-semibold">GE Aerospace</b>, as part of the{" "}
        <b className="font-semibold">Edison Engineering Development Program</b>,
        contributing full-time to aircraft engine development, completing
        advanced courses in engineering, building core technical leadership
        skills, and working towards a masters degree.
      </p>
      <hr className="mx-auto mb-5 w-7 border-neutral-500" />
      <p className="text-2xl ">
        Over the past 5 years, I have gained valuable industry experience as a
        mechanical engineer at both a{" "}
        <b className="font-semibold">
          startup drone technology company called MatrixSpace
        </b>
        , and in the{" "}
        <b className="font-semibold">
          robotics/automation industry at Amazon Robotics
        </b>
        , where I was able to apply my formal education as a member of
        interdisciplinary teams of career engineers. Here I got accustomed to
        both the feel of a small company with dynamic timelines, and how to
        maximize my contribution to large scale programs at one of the worlds
        largest companies.
      </p>
      {/* <p className="text-2xl ">
        Throughout my undergrad degree at Northeastern University, I led the
        structures team of{" "}
        <b className="font-semibold">Northeastern Electric Racing (FSAE)</b>,
        where engineers, computer scientists, and business men/women design,
        fabricate and race an electric race car. My biggest contribution was the
        delivery the 2024 competition year chassis, where I completed the
        design, and oversaw the logistics/fabrication requirements. Here, I have
        gained skills in mechanical design, fabrication, project management, and
        leadership.
      </p> */}
      {/* <p className="text-2xl ">
        I have always sought to learn from the leaders I work with, in Boy
        Scouts, engineering clubs, co-ops, and in my personal life, so that when
        the need is presented, and/or I feel compelled to do so, I can be an
        effective leader and advance the groups goals. Earning the rank of{" "}
        <b className="font-semibold">Eagle Scout</b> when I was 17, leading a
        team within Northeastern Electric Racing as the{" "}
        <b className="font-semibold">Head Structures Engineer</b>, and serving
        as the <b className="font-semibold">Vice President</b> of a STEM
        fraternity local to Northeastern University, are some examples of how I
        have achieved this continuous goal.
      </p> */}
    </section>
  );
}
