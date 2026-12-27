import { Jost, Playfair_Display } from "next/font/google";
import Img from "./Img";
import List from "./List";

const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"] });
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

// Har logo ka size picture ke mutabiq
const logoStyles = {
  GE: "h-10 w-42.5 ml-19",
  amazon: "h-10 w-32 -translate-y-3",
};

// Education aur Experience dono isi design ko use karte hain
export default function Timeline({ title, items }) {
  return (
    <div className={`${jost.className} font-light text-neutral-800 mt-20`}>
      <h2
        className={`${playfair.className} mb-20 pr-16 text-center text-[54px] italic leading-10`}
      >
        {title}
      </h2>

      <div className="border-l border-neutral-600">
        {items.map((item) => (
          <div
            key={item.place}
            className="relative pb-7 pl-2.75 text-base leading-7.5"
          >
            {/* Line par kala gol nishan */}
            <span className="absolute left-[-5.5px] top-15.25 size-2.5 rounded-full bg-black" />

            <p className="text-[17px] font-medium my-4">{item.date}</p>

            <div className="mt-1.25 px-2">
              <div className="flex justify-between  items-center my-5">
                <h3 className="text-[20px] font-medium">{item.place}</h3>

                {item.logos ? (
                  // Image wale logos (1 ya 2)
                  <div className="flex shrink-0 items-center gap-3">
                    {item.logos.map((src) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${item.place} logo`}
                        className="size-14 object-contain"
                      />
                    ))}
                  </div>
                ) : (
                  // Baqi entries pehle jaisi
                  <Img
                    label={item.logo}
                    className={`shrink-0 object-contain rounded-full ${logoStyles[item.logo] ?? "size-11"}`}
                  />
                )}
              </div>
              <p className="italic  text-[18px] text-gray-700 font-medium">
                {item.role}
              </p>

              <div className="mt-1 pl-3.5 text-[18px]">
                {item.groups.map((group) => (
                  <div key={group.heading} className="mb-1">
                    {group.heading && <p>{group.heading}</p>}
                    <List items={group.items} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
