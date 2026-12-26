import { useState, type PointerEvent } from "react";
import type { IconType } from "react-icons";
import { FiServer, FiVideo, FiDatabase, FiLayout, FiTerminal, FiCode, FiLayers } from "react-icons/fi";
import {
  SiBraintree,
  SiCpanel,
  SiDocker,
  SiDoctrine,
  SiElasticsearch,
  SiExpress,
  SiGit,
  SiGitlab,
  SiJavascript,
  SiLaravel,
  SiLivewire,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPaypal,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiStripe,
  SiSymfony,
  SiTailwindcss,
  SiTypescript,
  SiVonage,
  SiVuedotjs,
} from "react-icons/si";
import { siteData } from "@/data/site";
import Section from "./Section";

const groupIcons: Record<string, IconType> = {
  Languages: FiCode,
  Backend: FiServer,
  Frontend: FiLayout,
  "Databases & Search": FiDatabase,
  "Queues & Caching": FiLayers,
  Integrations: FiVideo,
  "DevOps & Tools": FiTerminal,
};

const logos: Record<string, { icon: IconType; color?: string }> = {
  JavaScript: { icon: SiJavascript, color: "#e8c51c" },
  TypeScript: { icon: SiTypescript, color: "#3b82d6" },
  PHP: { icon: SiPhp, color: "#8189c4" },
  Python: { icon: SiPython, color: "#4b8bbe" },
  "Node.js": { icon: SiNodedotjs, color: "#5fa04e" },
  "Express.js": { icon: SiExpress },
  NestJS: { icon: SiNestjs, color: "#e0234e" },
  Laravel: { icon: SiLaravel, color: "#ff2d20" },
  Symfony: { icon: SiSymfony },
  React: { icon: SiReact, color: "#38b6d8" },
  "Next.js": { icon: SiNextdotjs },
  "Vue.js": { icon: SiVuedotjs, color: "#42b883" },
  Livewire: { icon: SiLivewire, color: "#ee5d99" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38bdf8" },
  MongoDB: { icon: SiMongodb, color: "#47a248" },
  MySQL: { icon: SiMysql, color: "#5b8fb0" },
  PostgreSQL: { icon: SiPostgresql, color: "#5b87c4" },
  Elasticsearch: { icon: SiElasticsearch, color: "#00bfb3" },
  Mongoose: { icon: SiMongoose, color: "#cc3333" },
  Doctrine: { icon: SiDoctrine, color: "#fc6a31" },
  Redis: { icon: SiRedis, color: "#ff4438" },
  RabbitMQ: { icon: SiRabbitmq, color: "#ff6600" },
  Stripe: { icon: SiStripe, color: "#7a73ff" },
  Braintree: { icon: SiBraintree },
  PayPal: { icon: SiPaypal, color: "#4b7bd6" },
  Vonage: { icon: SiVonage },
  "OpenAI API": { icon: SiOpenai },
  Docker: { icon: SiDocker, color: "#2496ed" },
  "GitLab CI/CD": { icon: SiGitlab, color: "#fc6d26" },
  Git: { icon: SiGit, color: "#f05032" },
  cPanel: { icon: SiCpanel, color: "#ff6c2c" },
};

function Skill({ name }: { name: string }) {
  const logo = logos[name];
  return (
    <li className="flex h-10 items-center gap-2.5 rounded-xl bg-bg px-3.5 text-[15px] font-semibold text-fg">
      {logo && <logo.icon className="h-5 w-5" style={{ color: logo.color }} aria-hidden="true" />}
      {name}
    </li>
  );
}

export default function Skills() {
  const [open, setOpen] = useState("Backend");

  const openOnHover = (e: PointerEvent, category: string) => {
    if (e.pointerType === "mouse" && window.matchMedia("(min-width: 1280px)").matches) {
      setOpen(category);
    }
  };

  return (
    <Section id="skills" title="Skills" subtitle="The tools I reach for in production.">
      <div className="flex flex-col gap-3 xl:h-[430px] xl:flex-row">
        {siteData.skills.map(({ category, summary, skills }, i) => {
          const Icon = groupIcons[category] ?? FiCode;
          return (
            <div
              key={category}
              className="card skill-panel"
              data-open={open === category}
              onPointerEnter={(e) => openOnHover(e, category)}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={open === category}
                  aria-controls={`skill-panel-${i}`}
                  onClick={() => setOpen(category)}
                >
                  <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{category}</span>
                </button>
              </h3>
              <div id={`skill-panel-${i}`} className="skill-panel-body">
                <div className="flex h-full flex-col px-5 pb-6 xl:w-[650px] xl:p-10">
                  <Icon className="hidden h-8 w-8 text-accent xl:block" aria-hidden="true" />
                  <p className="mt-auto hidden text-[46px] font-extrabold leading-tight tracking-tight text-fg xl:block" aria-hidden="true">
                    {category}
                  </p>
                  <p className="max-w-[46ch] leading-relaxed text-muted xl:mt-3 xl:text-lg">{summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2 xl:mt-7">
                    {skills.map((skill) => (
                      <Skill key={skill} name={skill} />
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
