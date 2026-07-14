import { aboutMeSteps } from "../../constants/content";
import marcelinoImage from '../../assets/me-4.jpg'

export default function About() {
  return (
    <section id="about">
      <div className="max-w-[1140px] mx-auto px-12 py-20 max-md:px-6 max-md:py-[60px]">
        <h2 className="text-[clamp(22px,3.5vw,32px)] font-bold text-white mb-10">
          About me <span className="text-[#a78bfa] text-[0.75em] align-middle">✦</span>
        </h2>
        <div className="flex flex-row gap-7 max-lg:flex-col self-center">
          <img src={marcelinoImage} className="rounded-3xl aspect-auto max-h-[480px] overflow-hidden max-lg:self-center"/>
          <div className="flex flex-col gap-7">
            {aboutMeSteps.map((step) => (
              <div key={step.number} className="flex items-start gap-5 p-6 border border-white/[0.08] rounded-2xl bg-[#1a1a1a] transition-colors duration-200 hover:border-[rgba(167,139,250,0.25)]">
                <div>
                  <h3 className="text-[17px] font-semibold mb-2 text-white">{step.title}</h3>
                  <p className="text-sm text-white/55 max-w-[600px] leading-[1.75] mb-[14px]">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
