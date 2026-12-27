// Saara text yahan hai. Kuch badalna ho to sirf is file mein badlein.
const logo = (src, alt) => (
  <img
    src={src}
    alt={alt}
    style={{ width: 64, height: 64, objectFit: "contain" }}
  />
);
export const education = [
  {
    date: "2022 – 2026",
    place:
      "NUST College of Electrical & Mechanical Engineering (CEME) – Rawalpindi, Pakistan",
    role: "B.S. in Mechanical Engineering",
    logos: ["/logos/nust.jpeg", "/logos/eme.jpeg"],
    groups: [
      {
        heading: "Relevant Coursework:",
        items: [
          "Finite Element Analysis (FEA), Computational Fluid Dynamics (CFD), Machine Design, Robotics & Automation, Control Engineering, Heat & Mass Transfer.",
        ],
      },
      {
        heading: "Involvement:",
        items: [
          {
            text: "Certified SolidWorks Associate (CSWA)",
            sub: ["idr 2 line ki detail btaii"],
          },
          {
            text: "ASME e-HPVC Team (QN-804) — Mechanical Design & Analysis",
            sub: ["idr 2 line ki detail btaii"],
          },
          {
            text: "Student Member, ASME & Registered Engineer Applicant, PEC",
            sub: ["idr 2 line ki detail btaii"],
          },
          {
            text: "Member, EME Cricket Club & EME Horse Riding Club",
            sub: ["idr 2 line ki detail btaii"],
          },
          {
            text: "Volunteer, NUST Volunteer Club & Alkhidmat Foundation",
            sub: ["idr 2 line ki detail btaii"],
          },
        ],
      },
      {
        heading: "Awards:",
        items: [
          "Dean’s List (2020-2024)",
          "Northeastern Student Life Award 2021",
        ],
      },
    ],
  },
  {
    date: " August 2020 – June 2022",
    place: "F.G. Sir Syed College – Rawalpindi, Pakistan",
    role: "Higher Secondary School Certificate (FSc Pre-Engineering)",
    logo: logo("/logos/syed.jpeg", "Sir Syed College logo"),
    groups: [
      {
        heading: "",
        items: [
          "Graduated with A1 Grade (Highest Distinction)",
          "Member, College Badminton Team",
        ],
      },
    ],
  },
  {
    date: "April 2018 – May 2020",
    place: "Army Public School and College – Rawat, Islamabad",
    role: "Secondary School Certificate (Matriculation, Computer Science)",
    logo: logo("/logos/Aps.jpeg", "APS logo"),
    groups: [
      {
        heading: "",
        items: ["Ranked 5th Overall in school", "Captain, School Cricket Team"],
      },
    ],
  },
];

export const experience = [
  {
    date: "February 2025",
    place: "GE Aerospace – Lynn, MA",
    role: "Mechanical Engineer (Edison Engineer)",
    logo: "lu",
    groups: [
      {
        heading: "",
        items: [
          "Member of the Edison Engineering Development Program (EEDP); focus on aircraft engine development",
          "Completing 3x 8-12 month rotations on various teams",
          "Completing Advanced Courses in Engineering (ACE)",
          "Working towards a master’s degree in engineering",
        ],
      },
    ],
  },
  {
    date: "January – July 2023",
    place: "Amazon Global Robotics – Reading, MA",
    role: "Hardware Development Engineering Coop",
    logo: "amazon",
    groups: [
      {
        heading: "",
        items: [
          "Prototyped hardware solutions to network issues",
          "Data Analysis (SQL, MATLAB, Excel)",
          "Electromechanical system analysis",
          "Utilized SolidWorks, Finite Element Analysis to reduce hardware weight and improve performance",
          "Worked with interdisciplinary teams",
        ],
      },
    ],
  },
  {
    date: "January 2021 – July 2023",
    place: "Northeastern Electric Racing – Boston, MA",
    role: "Head of Structural Systems, Chassis Project Lead",
    logo: "NER",
    groups: [
      {
        heading: "",
        items: [
          "Achieved weight reductions, improved system integration, manufacturability and performance metrics",
          "Managed chassis, aerodynamics, bodywork, firewall, IA development and improvement projects",
        ],
      },
    ],
  },
  {
    date: "January – July 2022",
    place: "MatrixSpace, Inc. – Burlington, MA",
    role: "Mechanical Engineering Coop",
    logo: "Matrix",
    groups: [
      {
        heading: "",
        items: [
          "Designed hardware for compact autonomous UAV’s and data link modules",
          "Flight testing, thrust and efficiency optimization",
          "Electronic schematics (diagrams, component wiring)",
          "Vendor relations and sourcing custom hardware",
        ],
      },
    ],
  },
];

export const skills = [
  {
    title: "Computer Aided Design (CAD)",
    list: [
      { name: "SolidWorks", level: 73 },
      { name: "AutoCAD", level: 46 },
      { name: "OnShape", level: 59 },
      { name: "Fusion 360", level: 46 },
    ],
  },
  {
    title: "Mechanical Design/Analysis",
    list: [
      { name: "SolidWorks Simulation (FEA)", level: 65 },
      { name: "ANSYS Mechanical (FEA)", level: 59 },
      { name: "Design For Manufacturing (DFM)", level: 44 },
      { name: "Tolerance Stack-ups/Analysis", level: 50 },
      { name: "Engineering Drawings (GD&T, etc.)", level: 53 },
    ],
  },
  {
    title: "Fabrication/Prototyping",
    list: [
      {
        name: "Machining (CNC, manual mill, lathe, Router, Water Jet, Laser Cutter)",
        level: 64,
      },
      { name: "3D printing", level: 71 },
      { name: "Rapid Prototyping", level: 71 },
      { name: "Soldering, Wiring, PDB Fabrication", level: 64 },
      { name: "Power & Hand Tools", level: 78 },
    ],
  },
  {
    title: "Design Documentation/Logistics",
    list: [
      { name: "Product Lifecycle Management (PLM)", level: 60 },
      { name: "Engineering Change Orders (ECO’s)", level: 55 },
      { name: "Product Data Management (PDM)", level: 74 },
      { name: "Technical Leadership", level: 54 },
      { name: "Project Management", level: 58 },
      { name: "Formal/Technical Presentations", level: 70 },
    ],
  },
  {
    title: "Programming",
    list: [
      { name: "C++", level: 36 },
      { name: "MATLAB", level: 43 },
      { name: "Python", level: 21 },
    ],
  },
  {
    title: "Technical Misc.",
    list: [
      { name: "Microsoft Suite (Excel, Powerpoint, etc.)", level: 83 },
      { name: "Video Editing, Cinematography", level: 93 },
      {
        name: "Adobe Suite (Premiere, Photoshop, Lightroom, Illustrator, etc.)",
        level: 55,
      },
    ],
  },
];
