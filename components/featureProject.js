import Link from "next/link";

const featuredProjects = [
  {
    video: "/video/fypvid.mp4",
    title: "Design and Fabrication of a Vine Bot",
    subtitle: "Final Year Project (BSME)",
    description:
      "I developed a bio-inspired soft pneumatic robot designed to navigate tight, unstructured environments by growing outward from its tip through eversion. Working with a four-member team, we iterated from tendon-driven to pouch-motor prototypes to build a 1-meter parachute-nylon system operating at 25–50 psi. I modeled the base and body assembly in SolidWorks, validated structural safety in ANSYS (FoS 2.85–5.05 under internal pressure), and integrated an Arduino control setup to regulate pressure and directional growth.",
  },
  {
    image: "/image/project22.jpeg",
    title: "ASME e-HPVC Human-Powered Trike (QN-804)",
    subtitle: "Team Member (Mechanical Design & Analysis)",
    description:
      "I contributed to the design, fabrication, and analysis of a semi-recumbent human-powered tricycle for the ASME e-Human Powered Vehicle Challenge (QN-804). Our team built a 37 kg steel chassis featuring a 130° seat angle, front-wheel steering, rear disc braking, and a competition-grade Roll Protection System (RPS) alongside a pedal-assist hybrid concept. Utilizing SolidWorks, FEA, and CFD, we optimized structural integrity and aerodynamic fairings to deliver a reliable prototype across speed and endurance events.",
  },
];

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="mx-auto w-full px-5 py-11 md:w-[70vw] md:px-0"
    >
      <h2 className="mb-10 text-center text-5xl italic md:text-[68px]">
        Projects
      </h2>

      <div className="flex flex-col gap-16">
        {featuredProjects.map((project, index) => (
          <div
            key={project.title}
            className="grid grid-cols-1 items-center gap-10 md:grid-cols-2"
          >
            <div
              className={`w-full overflow-hidden bg-gray-100 shadow-2xl ${
                index % 2 !== 0 ? "md:order-2" : ""
              }`}
            >
              {project.video ? (
                <video
                  src={project.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-auto w-full"
                />
              )}
            </div>

            <div className="text-left">
              <h3 className="mb-1 text-[30px] font-semibold leading-tight text-[#999999]">
                {project.title}
              </h3>
              <h4 className="mb-4 text-[25px] leading-tight text-[#fd040c] md:text-[19px]">
                {project.subtitle}
              </h4>
              <p className="text-[20px] text-black">{project.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/engineering-projects"
          className="inline-block rounded-xl bg-[#555b5f] px-6 py-3 text-base font-semibold text-white transition duration-300 hover:bg-[#333333]"
        >
          View All Projects
        </Link>
      </div>
    </section>
  );
}
