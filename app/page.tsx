import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Work from "@/components/Work";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { skillGroups, marqueeSkills } from "@/data/skills";
import { experience, education } from "@/data/site";

const about = "I’m Nidhi Yadav, a frontend developer with a passion for building engaging, intuitive and visually refined digital experiences. I enjoy combining design thinking with development to transform ideas into functional websites and interactive interfaces.";
const stats = [
  [2, "+", "years of experience"],
  [projects.length, "", "projects shown here"],
  [Number(education.cgpa), "", "CGPA, B.Sc. IT"],
] as const;
// Profile links still set to a site's home page count as not added yet.
const socials = Object.entries({ LinkedIn: site.socials.linkedin, GitHub: site.socials.github });
const wrap = "px-5 py-24 md:px-10 md:py-40";

export default function Page() {
  return (
    <>
      <Header />
      <Motion />
      <main>
        <section id="home" className="overflow-hidden bg-night pt-24 text-snow">
          <div className="px-5 md:px-10">
            <p data-after className="flex justify-between gap-4 border-b border-snow/20 pb-4"><span>Frontend developer portfolio</span><span>India</span></p>
            <p className="big mt-6 text-[19vw] !font-extrabold uppercase md:text-[10.5vw]">
              <span className="block overflow-hidden"><span data-line className="block">Nidhi <span className="block text-flame md:inline">Yadav</span></span></span>
            </p>
            <div data-after className="mt-6 grid gap-8 lg:grid-cols-2">
              <h1 className="big text-[7vw] md:text-4xl">Design-minded Developer Building Digital Experiences.</h1>
              <div>
                <p className="max-w-[48ch] text-lg text-snow/80">I create thoughtful digital experiences through frontend development, interaction design and creative problem-solving.</p>
                <div className="mt-6 flex flex-wrap items-center gap-4 font-bold">
                  <a href="#work" className="bg-flame px-7 py-4 text-night hover:bg-snow">View My Work</a>
                  <a href="#contact" className="border border-snow/50 px-7 py-4 hover:bg-snow hover:text-night">Contact Me</a>
                  <a href="#work" aria-label="Scroll to work" className="p-2"><ArrowDown /></a>
                </div>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="-mx-10 mt-14 -rotate-3 space-y-4 pb-10">
            {[projects.filter((p) => p.image).slice(0, 5), projects.filter((p) => p.image).slice(5)].map((row, r) => (
              <div key={r} className="reel flex w-max" style={r ? { animationDirection: "reverse" } : undefined}>
                {[...row, ...row].map((p, i) => (
                  <div key={i} className="relative mr-4 aspect-[16/10] w-[72vw] shrink-0 md:w-[30vw]">
                    <Image src={p.image} alt="" fill priority={r === 0 && i < 3} sizes="(min-width: 768px) 30vw, 72vw" className="object-cover" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <div aria-hidden="true" className="overflow-hidden bg-flame py-5 text-night">
          <div className="roll flex w-max">
            {[...marqueeSkills, ...marqueeSkills].map((s, i) => <span key={i} className="big px-8 text-4xl md:text-6xl">{s}</span>)}
          </div>
        </div>

        <Work />

        <section id="about" className={`${wrap} bg-mist`}>
          <h2 className="mb-10 text-3xl">A little about me.</h2>
          <p data-words className="big max-w-[24ch] text-4xl !leading-[1.1] md:text-7xl">
            {about.split(" ").map((w, i) => <span key={i} data-word>{w} </span>)}
          </p>
          <p data-rise className="mt-12 max-w-[50ch] text-2xl">My approach: start with the design and the person using it, build reusable components, then add motion only where it helps.</p>
          <dl className="mt-20 grid gap-10 sm:grid-cols-3">
            {stats.map(([n, suffix, label]) => (
              <div key={label} className="flex flex-col-reverse border-t border-night/20 pt-4">
                <dt>{label}</dt>
                <dd className="big text-7xl md:text-9xl"><span data-count={n}>{n}</span>{suffix}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="skills" className="bg-night py-24 text-snow md:py-36">
          <h2 className="big mb-14 px-5 text-[10vw] md:px-10 md:text-7xl">Skills and <span className="block text-flame">expertise</span></h2>
          {skillGroups.map((g, n) => (
            <div key={g.id} data-rise className="group border-t border-snow/20 px-5 py-10 transition-colors duration-300 hover:bg-flame hover:text-night md:px-10">
              <h3 className={`big text-[8vw] md:text-6xl ${n % 2 ? "md:text-right" : ""}`}>{g.title}</h3>
              <ul className={`mt-5 flex flex-wrap gap-x-3 gap-y-3 ${n % 2 ? "md:justify-end" : ""}`}>
                {g.skills.map((k) => <li key={k} className="border border-current px-4 py-2 md:text-lg">{k}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section id="experience" className="bg-[#2438C9] px-5 py-24 text-snow md:px-10 md:py-36">
          <h2 className="big text-[10vw] md:text-7xl">Experience</h2>
          <div data-timeline className="relative mt-16 space-y-24 pl-8 md:pl-16">
            <span aria-hidden="true" data-draw className="absolute inset-y-0 left-0 w-1 origin-top bg-flame" />
            <article className="grid gap-8 lg:grid-cols-12">
              <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
                <p className="big text-[7vw] md:text-4xl">{experience.period}</p>
                <h3 className="mt-4 text-2xl font-bold">{experience.title}</h3>
                <p className="text-lg">{experience.company}, {experience.location}</p>
              </div>
              <ul className="space-y-4 lg:col-span-7">
                {experience.items.map((x) => (
                  <li key={x.text} data-rise className="bg-snow p-6 text-night md:p-8">
                    <p className="text-xl leading-snug md:text-2xl">{x.text}</p>
                    <p className="mt-4 text-sm font-bold text-[#2438C9]">{x.tags.join(", ")}</p>
                  </li>
                ))}
              </ul>
            </article>
            <article data-rise className="grid gap-4 lg:grid-cols-12">
              <p className="big text-[7vw] md:text-4xl lg:col-span-5">{education.years}</p>
              <div className="lg:col-span-7">
                <h3 className="text-2xl font-bold">{education.degree}</h3>
                <p className="text-lg">{education.school}, CGPA {education.cgpa}</p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className={`${wrap} bg-night text-snow`}>
        <h2 className="big max-w-[14ch] text-[clamp(3rem,9vw,9.5rem)]">Have something interesting in mind?</h2>
        <p className="mt-8 text-3xl">Let’s create something meaningful together.</p>
        <a href={`mailto:${site.email}`} className="group mt-12 flex items-center gap-4 break-all border-y border-snow/20 py-8 text-2xl hover:text-flame md:text-5xl">
          {site.email}<ArrowUpRight className="shrink-0 transition group-hover:rotate-45" />
        </a>
        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <ContactForm />
          <ul className="space-y-4 text-2xl lg:justify-self-end">
            {socials.map(([name, url]) => (
              <li key={name}>
                {new URL(url).pathname === "/" ? <span className="text-snow/50">{name} (link to be added)</span> : <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-flame">{name}</a>}
              </li>
            ))}
            <li><a href={site.resume} download className="hover:text-flame">Download resume</a></li>
            <li><a href="#home" className="hover:text-flame">Back to top ↑</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
