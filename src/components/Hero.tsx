import { FiArrowDown, FiDownload, FiGithub, FiLinkedin } from "react-icons/fi";
import { siteData } from "@/data/site";

const { personal } = siteData;
const [firstName, lastName] = personal.name.split(" ");

const facts = [
  { text: "2.5+ years building products", dot: "bg-yellow", position: "left-[13%] top-[18%]" },
  { text: "Gempacked, 40K+ products", dot: "bg-red", position: "left-0 top-[34%]" },
  { text: "FilmLauncher at Buggcy", dot: "bg-blue", position: "right-[7%] top-[20%]" },
  { text: "Open to opportunities", dot: "bg-teal", position: "right-0 top-[37%]" },
];

const socials = [
  { icon: FiGithub, href: personal.github, label: "GitHub" },
  { icon: FiLinkedin, href: personal.linkedin, label: "LinkedIn" },
];

function Portrait() {
  return (
    <div className="portrait relative mx-auto w-[min(86vw,400px)] lg:absolute lg:bottom-0 lg:left-[53%] lg:w-[min(76svh,620px)] lg:-translate-x-1/2">
      <img
        src="/maroof-sultan.webp"
        alt="Portrait of Maroof Sultan"
        width={480}
        height={480}
        className="h-auto w-full"
      />
    </div>
  );
}

function Facts() {
  return (
    <div className="hidden lg:block">
      <svg className="portrait-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M43 36 C 36 22 22 24 15 35" />
        <path d="M64.5 35 C 71 20 91 18 90 38" />
      </svg>
      <ul>
        {facts.map(({ text, dot, position }) => (
          <li
            key={text}
            className={`fact absolute flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-bg px-4 py-2.5 text-[15px] font-medium text-fg ${position}`}
          >
            <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex flex-col pb-8 pt-20 lg:h-svh lg:max-h-[1000px] lg:min-h-[680px] lg:p-0"
    >
      <Facts />
      <Portrait />

      <h1 className="relative -mt-6 text-fg sm:-mt-10 lg:static lg:mt-0">
        <span className="block text-[clamp(4rem,21vw,7.5rem)] font-extrabold leading-[0.86] tracking-[-0.045em] lg:absolute lg:bottom-[164px] lg:left-0 lg:text-[clamp(5.5rem,9.4vw,8.5rem)]">
          <span className="block">{firstName} </span>
          <span className="block">
            {lastName}
            <span className="sr-only">, </span>
          </span>
        </span>
        <span className="mt-7 block lg:absolute lg:bottom-[196px] lg:right-0 lg:mt-0 lg:w-[290px]">
          <span className="block text-[17px] font-semibold text-blue">{personal.role} </span>
          <span className="mt-2 block text-2xl font-semibold leading-[1.28] tracking-tight [text-wrap:pretty] lg:text-[23px]">
            I build the products that keep streaming, payments and stores running.
          </span>
        </span>
      </h1>
      <p className="relative mt-4 text-lg leading-relaxed text-muted lg:absolute lg:right-0 lg:top-[calc(100%-184px)] lg:mt-0 lg:w-[290px] lg:text-[15px]">
        Full stack work with React, Node.js, Laravel and Symfony: interfaces, APIs, queue workers and payment
        flows for platforms with thousands of users.
      </p>

      <div className="relative mt-8 flex flex-wrap gap-3 lg:absolute lg:bottom-[84px] lg:left-0 lg:mt-0">
        <a href="#projects" className="btn-primary">
          See my work
        </a>
        <a href={personal.cv} download="Maroof_Sultan_Resume.pdf" className="btn-outline">
          <FiDownload className="h-5 w-5" aria-hidden="true" />
          Résumé
        </a>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center justify-between gap-x-6 text-[15px] text-muted lg:absolute lg:inset-x-0 lg:bottom-4 lg:mt-0">
        <a href="#about" className="inline-flex h-11 items-center gap-2 hover:text-fg transition-colors">
          <FiArrowDown className="h-4 w-4" aria-hidden="true" />
          Learn more about Maroof
        </a>
        <ul className="flex gap-6">
          {socials.map(({ icon: Icon, href, label }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 hover:text-fg transition-colors"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
