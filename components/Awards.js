import List from "./List";

export default function Awards() {
  return (
    <div>
      <h2 className="mb-7 text-center font-serif text-[28px] italic">Awards</h2>

      <h3 className="text-sm font-semibold">Boy Scouts of America</h3>
      <p>Eagle Scout – 2019</p>
      <List
        items={[
          "Project, constructed a boardwalk through marshland at local elementary school.",
          "500+ hours of community service",
        ]}
      />

      <h3 className="mt-4 text-sm font-semibold">Northeastern University</h3>
      <List
        items={[
          { text: "Student Life Award (Digital Storytelling) – 2021", sub: ["Study Abroad Film (click icon to view)"] },
          { text: "Dean’s list – 2020 to Present", sub: ["Awarded for maintaining a GPA above 3.5"] },
        ]}
      />

      {/* Video ka button */}
      <a href="https://youtube.com" aria-label="Watch film" className="mt-2 inline-flex size-7 items-center justify-center rounded-full bg-black text-[11px] text-white">
        ▶
      </a>
    </div>
  );
}
