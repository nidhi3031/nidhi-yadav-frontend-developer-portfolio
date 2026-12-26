import { featuredIds, projects } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const featured = featuredIds.flatMap((id) => projects.filter((p) => p.id === id));
const more = projects.filter((p) => !featuredIds.includes(p.id));
const light = ["aumen-healthcare", "atrai"];
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Work() {
  return (
    <section id="work">
      <div className="px-5 pt-24 md:px-10">
        <h2 className="big text-[12vw] md:text-8xl">Selected Work</h2>
        <p className="mt-3 text-xl">Some things I’ve designed and built.</p>
      </div>
      <div className="space-y-6 px-3 pt-10 md:px-6">
        {featured.map((p, i) => (
          <article key={p.id} className="lg:sticky lg:h-[calc(100svh-7rem)] lg:min-h-[34rem]" style={{ top: `${5 + i * 0.7}rem` }}>
            <a data-card href={p.url} {...ext} className={`group grid h-full origin-top gap-8 overflow-hidden p-5 md:p-10 lg:grid-cols-12 ${light.includes(p.id) ? "text-night" : "text-snow"}`} style={{ background: p.palette.bg }}>
              <div className="flex flex-col justify-between gap-6 lg:col-span-4">
                <p className="flex justify-between border-b border-current pb-3"><span>Project {String(i + 1).padStart(2, "0")}</span><span>{p.kind}</span></p>
                <div>
                  <h3 className="big text-[9vw] md:text-5xl">{p.title}</h3>
                  <p className="mt-4 max-w-[46ch] text-lg">{p.description}</p>
                  <p className="mt-3 text-sm font-bold">{p.tech.join(", ")}</p>
                </div>
                <span className="flex items-center gap-2 font-bold">Visit website <ArrowUpRight aria-hidden="true" className="transition group-hover:rotate-45" /></span>
              </div>
              <div className="self-center overflow-hidden rounded-t-lg bg-snow shadow-2xl lg:col-span-8">
                <div aria-hidden="true" className="flex gap-1.5 p-3">{[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-night/25" />)}</div>
                <div className="relative aspect-[16/10]">
                  {p.image ? (
                    <Image src={p.image} alt={`${p.title} website screenshots`} fill sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  ) : (
                    <span aria-hidden="true" className="big grid h-full place-items-center bg-night text-[10vw] text-snow md:text-7xl">{p.title}</span>
                  )}
                </div>
              </div>
            </a>
          </article>
        ))}
      </div>
      <div className="px-5 py-20 md:px-10">
        <h3 className="mb-6 text-3xl">More work</h3>
        {more.map((p) => (
  <a key={p.id} data-rise href={p.url} {...ext} className="group flex items-center justify-between gap-4 border-t border-night/15 py-6">
    <span className="min-w-0 flex-1 transition-transform group-hover:translate-x-4">
      <span className="big block text-3xl md:text-6xl">{p.title}</span>
      <span className="mt-2 block text-sm font-bold text-night/70 md:text-lg">{p.tech.join(", ")}</span>
    </span>
    <span className="relative hidden h-20 w-32 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
      <Image src={p.image} alt="" fill sizes="128px" className="object-cover" />
    </span>
    <ArrowUpRight aria-hidden="true" className="shrink-0" />
  </a>
))}
      </div>
    </section>
  );
}
