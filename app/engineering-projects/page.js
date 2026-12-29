// app/engineering-projects/page.js
// Local images: public/image/   |   Video: public/video/

import Link from "next/link";

const projects = [
  {
    video: "/video/fypvid.mp4",
    title: "Design and Fabrication of a Vine Bot",
    subtitle: "Final Year Project (BSME)",
    description:
      "I developed a bio-inspired soft pneumatic robot designed to navigate tight, unstructured environments by growing outward from its tip through eversion. Working with a four-member team, we iterated from tendon-driven to pouch-motor prototypes to build a 1-meter parachute-nylon system operating at 25–50 psi. I modeled the base and body assembly in SolidWorks, validated structural safety in ANSYS (FoS 2.85–5.05 under internal pressure), and integrated an Arduino control setup to regulate pressure and directional growth.",
  },
  {
    image: "/image/project2.jpeg",
    title: "ASME e-HPVC Human-Powered Trike (QN-804)",
    subtitle: "Team Member (Mechanical Design & Analysis)",
    description:
      "I contributed to the design, fabrication, and analysis of a semi-recumbent human-powered tricycle for the ASME e-Human Powered Vehicle Challenge (QN-804). Our team built a 37 kg steel chassis featuring a 130° seat angle, front-wheel steering, rear disc braking, and a competition-grade Roll Protection System (RPS) alongside a pedal-assist hybrid concept. Utilizing SolidWorks, FEA, and CFD, we optimized structural integrity and aerodynamic fairings to deliver a reliable prototype across speed and endurance events.",
  },
  {
    image: "/image/project33.jpeg",
    title: "Toggle Clamp Failure Analysis",
    subtitle: "Mechanics of Materials Project (BSME)",
    description:
      "I performed a design and machine failure analysis on a mechanical toggle clamp assembly to evaluate stress concentrations, displacement, and structural safety under operational loading. Using free-body diagrams to determine internal reaction forces, I modeled the components with AISI materials and conducted static Finite Element Analysis (FEA) in SolidWorks Simulation. The results confirmed that the link strap met the minimum Factor of Safety (FoS ≥ 2), while identifying critical failure zones in the toggle arm, base, and spindle carrier that required redesign and material optimization to satisfy ASME standards.",
  },
  {
    image: "/image/project44.jpeg",
    title: "CFD Analysis of Flow Through a Rotating Region",
    subtitle: "Computational Fluid Dynamics Project (ANSYS Fluent)",
    description:
      "I performed a transient Computational Fluid Dynamics (CFD) analysis of airflow through a high-speed rotating domain (15,000 rpm) in ANSYS Fluent to evaluate velocity gradients, radial pressure rise, and anisotropic turbulence effects. Using an unstructured tetrahedral mesh of 561,703 cells verified through a three-level mesh independence study (<2% variation in outlet velocity), I applied the Reynolds Stress Model (RSM) with scalable wall functions and the energy equation enabled. The simulation captured centrifugal flow acceleration, secondary vortices, and radial pressure buildup consistent with published literature, demonstrating practical CFD validation for turbomachinery and rotating-flow applications.",
  },
  // Placeholder: apna title, text aur image yahan likho
  {
    image: "/image/project55.jpeg",
    title: "PUMA 560 Kinematics & Jacobian Analysis",
    subtitle: "Robotics Project (MATLAB)",
    description:
      "I implemented forward kinematics, inverse kinematics, and Jacobian matrix computation for a 6-DOF PUMA 560 industrial robotic manipulator using MATLAB. Applying the Denavit–Hartenberg (DH) convention, I modeled the complete kinematic chain to determine end-effector position and orientation, then solved the inverse kinematics via kinematic decoupling to separate position and orientation components. Finally, I formulated and computed the 6×6 geometric Jacobian matrix to map joint velocities to linear and angular task-space velocities, providing a foundation for motion control, force analysis, and singularity detection.",
  },
  {
    image: "/image/project66.jpeg",
    title: "2D Area Scanner Bot",
    subtitle: "Robotics & Control Systems Project (Arduino / ESP32)",
    description:
      "I co-developed a microcontroller-based control system for an autonomous 2D area scanner bot built for environmental mapping and obstacle avoidance. Integrating an array of two infrared (IR) sensors and five ultrasonic sensors with an ESP32 microcontroller, the system handles real-time sensor data acquisition, navigation, and wireless remote control. To support live monitoring and post-processing, we logged spatial scan data directly to Google Spreadsheets, delivering a cost-effective prototype suited for surveillance, robotics, and industrial automation.",
  },
];

export default function EngineeringProjects() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#333333]">
      {/* HERO SECTION */}
      <section
        className="relative mt-0 h-[60vh] bg-cover bg-center md:mt-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.48),rgba(0,0,0,0.48)), url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1800&q=90')",
        }}
      >
        <div className="absolute bottom-0 left-1/2 w-[90%] -translate-x-1/2 bg-white px-6 py-7 md:w-[60vw] md:px-16 md:py-6">
          <h1 className="text-center font-serif text-[36px] font-bold leading-tight text-black md:text-[48px]">
            Engineering Projects
          </h1>
          <p className="mt-3 px-1 text-justify text-[13px] leading-6 text-[#555555] md:px-10 md:text-[15px]">
            Here, I have displayed a number of engineering focused endeavors
            that I have either completed or am currently working on. These
            projects focus on part design, mostly in SolidWorks and other
            drafting methods (Manual Drafting, AutoCAD, etc.), as well as
            assembly creation and academic papers.
          </p>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="px-5 pb-20 pt-14 md:px-0">
        <div className="mx-auto flex w-full flex-col gap-16 md:w-[70vw]">
          {projects.map((project, index) => {
            const reverse = index % 2 !== 0;

            return (
              <div
                key={project.title}
                className={`grid grid-cols-1 items-center gap-10 mt-10 md:grid-cols-2 ${
                  reverse ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                {/* MEDIA */}
                <div className="w-full overflow-hidden  bg-gray-100 shadow-2xl">
                  {project.video ? (
                    <video
                      src={project.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      className="aspect-video h-full w-full object-cover"
                    >
                      Your browser does not support video.
                    </video>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className=" h-auto w-full"
                    />
                  )}
                </div>

                {/* TEXT */}
                <div className="w-full text-left">
                  <h2 className="mb-1 text-[30px]! font-semibold leading-tight text-[#999999] md:text-[26px]">
                    {project.title}
                  </h2>
                  <h3 className="mb-4 text-[25px] leading-tight text-[#fd040c] md:text-[19px]">
                    {project.subtitle}
                  </h3>
                  <p className="text-[20px] text-black ">
                    {project.description}
                  </p>

                  {/* DETAILS BUTTON */}
                  <div className="mt-5 text-right px-5">
                    <Link
                      href="#"
                      className="inline-block rounded-xl bg-[#555b5f] px-4 py-2 text-[11px] font-semibold text-white transition duration-300 hover:bg-[#333333]"
                    >
                      Project Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
