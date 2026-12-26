import { useState } from "react";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { siteData } from "@/data/site";
import Section from "./Section";

const accents = ["bg-blue", "bg-yellow", "bg-red", "bg-teal"];
const VISIBLE_POINTS = 3;

function Points({ items, accent }: { items: string[]; accent: string }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = items.length - VISIBLE_POINTS;

  return (
    <>
      <ul className="mt-4 space-y-2.5">
        {items.map((item, i) => (
          <li key={item} className={`gap-3 leading-relaxed text-muted ${expanded || i < VISIBLE_POINTS ? "flex" : "hidden"}`}>
            <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent}`} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-semibold text-fg hover:text-blue transition-colors"
        >
          {expanded ? "Show less" : `Show ${hiddenCount} more`}
          <FiChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      )}
    </>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Where I've shipped production software.">
      <ol className="ml-4 sm:ml-6 space-y-6 sm:space-y-8 border-l-2 border-line">
        {siteData.experiences.map((exp, i) => (
          <li key={exp.id} className="relative pl-7 sm:pl-12">
            <span
              className={`absolute top-0 -left-[17px] sm:-left-[25px] grid h-8 w-8 sm:h-12 sm:w-12 place-items-center rounded-lg sm:rounded-xl text-base sm:text-xl font-bold text-[#1f2028] ring-4 ring-bg ${accents[i % accents.length]}`}
              aria-hidden="true"
            >
              {exp.company[0]}
            </span>

            <article className="card grid gap-5 p-5 sm:p-8 lg:grid-cols-[15rem_1fr] lg:gap-10">
              <header>
                <p className="text-sm font-semibold uppercase tracking-wider text-muted">{exp.period}</p>
                <h3 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-fg">{exp.role}</h3>
                {exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex w-fit items-center gap-1 text-lg font-medium text-blue hover:underline"
                  >
                    {exp.company}
                    <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-1 text-lg font-medium text-blue">{exp.company}</p>
                )}
                <span className="mt-3 inline-block rounded-full border border-line px-3 py-1 text-xs text-muted">{exp.type}</span>
              </header>

              <div className="max-w-3xl">
                <p className="leading-relaxed text-fg">{exp.description}</p>
                <Points items={exp.bullets} accent={accents[i % accents.length]} />
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
