import { useReducedMotion } from "framer-motion";
import { Sparkles, ExternalLink } from "lucide-react";
import Button from "@/components/ui/Button";
import Parallax from "@/components/Parallax";
import Logo from "@/components/Logo";
import { useEffect, useState } from "react";
import CountUp from "@/components/fun/CountUp";
import Magnetic from "@/components/fun/Magnetic";

const STATS = [
  { value: "22", label: "microservices built and deployed at Valley Bank" },
  { value: "$60K/yr", label: "vendor contract eliminated" },
  { value: "80%+", label: "unit test coverage on my microservices" },
  { value: "13+ yrs", label: "building for the web" },
];

const TITLES = [
  "Full-Stack Software Engineer",
  "C#/.NET & Azure Microservices Dev",
  "Kubernetes & Cloud-Native Builder",
  // "Vue, React & Angular Front-End Dev",
  "CI/CD & DevOps Enthusiast",
  "Clean Architecture Advocate",
  "Team-First Dev & Intern Mentor",
];

function useTypewriter(words, { type = 45, erase = 25, hold = 1600 } = {}) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[i];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), hold);
    else if (deleting && text === "") {
      t = setTimeout(() => { setDeleting(false); setI((i + 1) % words.length); }, 200);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? erase : type
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, reduce, type, erase, hold]);

  return reduce ? words[0] : text;
}

export default function Hero(){
  const typed = useTypewriter(TITLES);

  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-sm uppercase tracking-widest text-gray-500">// Hi, I'm Caitee</p>
        <h1 className="text-4xl md:text-6xl font-extrabold mt-2 leading-tight">Software Engineer</h1>
        <p className="sr-only">{TITLES.join(". ")}</p>
        <div className="h-8 mt-4 relative" aria-hidden="true">
          <span className="text-lg md:text-xl font-mono">
            <span className="text-gray-500">&gt; I'm a</span>{" "}
            <span className="font-semibold">{typed}</span>
            <span className="cs-caret" />
          </span>
        </div>
        <div className="mt-6 flex gap-2">
          <Magnetic><Button asChild variant="primaryPink"><a href="#projects"><Sparkles className="h-4 w-4 mr-2"/>See projects</a></Button></Magnetic>
          <Magnetic><Button asChild variant="primaryOrange"><a href="docs/Resume-Caitlyn-Smith-nocontact.pdf" target="_blank" rel="noreferrer"><ExternalLink className="h-4 w-4 mr-2"/>Resumé</a></Button></Magnetic>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 max-w-lg" aria-label="Highlights">
          {STATS.map((s) => (
            <li key={s.label} className="rounded-xl px-4 py-3 glass ring-1 ring-black/5 dark:ring-white/10 bg-white/50 dark:bg-white/5">
              <CountUp value={s.value} className="block text-2xl font-extrabold tracking-tight bg-linear-to-r from-pink-500 via-violet-500 to-amber-500 bg-clip-text text-transparent" />
              <span className="block text-xs text-gray-600 dark:text-gray-400 mt-0.5 leading-snug">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="hidden md:block" aria-hidden="true">
        <Parallax strength={16}>
          <div className="relative w-full max-w-sm mx-auto">
            <div className="absolute -inset-6 rounded-4xl blur-2xl opacity-40 bg-linear-to-tr from-pink-300/30 via-violet-300/30 to-amber-300/30" />
              <Logo className="relative rounded-2xl w-full mt-8" />
          </div>
        </Parallax>
      </div>
    </div>
  );
}