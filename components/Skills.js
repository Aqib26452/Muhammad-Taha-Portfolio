import { skills } from "../app/data";

// Har line: baen taraf naam, daen taraf bar
const row = "grid min-h-7 grid-cols-2 items-center gap-5 text-[13px] md:grid-cols-[1fr_2fr]";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-11">
      <h2 className="mb-7 font-serif text-[28px] italic">Skillset</h2>

      {skills.map((group) => (
        <div key={group.title}>
          <div className={row}>
            <h4 className="uppercase">{group.title}</h4>
            <div className="flex justify-between border-b border-neutral-200">
              <span>Introduced</span>
              <span>Proficient</span>
              <span>Expert</span>
            </div>
          </div>

          {group.list.map((skill) => (
            <div key={skill.name} className={row}>
              <span>{skill.name}</span>
              <div className="h-px bg-neutral-200">
                {/* level 0 se 100 tak: bar ki lambai */}
                <div className="h-0.5 bg-neutral-500" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
