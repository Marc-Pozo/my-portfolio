import { experiences } from "../../constants/content";

export default function Experience() {
  return (
    <section id="experience">
      <div className="max-w-[1140px] mx-auto px-12 py-20 max-md:px-6 max-md:py-[60px]">
        <h2 className="text-[clamp(22px,3.5vw,32px)] font-bold text-white mb-10">
          Work experience <span className="text-[#a78bfa] text-[0.75em] align-middle">✦</span>
        </h2>
        <div className="flex flex-col gap-4">
          {experiences.map((exp) => (
            <div key={exp.company + exp.period} className="bg-[#1a1a1a] border border-white/[0.08] rounded-2xl px-7 py-6 transition-colors duration-200 hover:border-[rgba(167,139,250,0.25)]">
              <div className="flex justify-between items-start mb-4 gap-4">
                <div>
                  <h3 className="text-base font-semibold mb-1 text-white">{exp.role}</h3>
                  <p className="text-[#a78bfa] text-sm font-medium">{exp.company}</p>
                </div>
                <span className="text-white/55 text-[13px] whitespace-nowrap shrink-0">{exp.period}</span>
              </div>
              <ul className="list-disc pl-[18px] flex flex-col gap-1.5">
                {exp.highlights.map((h) => (
                  <li key={h} className="text-white/55 text-sm leading-[1.65]">{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
