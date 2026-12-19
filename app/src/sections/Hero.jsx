import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, ExternalLink } from "lucide-react";
import Button from "@/components/ui/Button";
import Parallax from "@/components/Parallax";
import Logo from "@/components/Logo";
import { useEffect, useState } from "react";

const TITLES = [
  "Full-Stack Software Engineer",
  "C#/.NET & Azure Microservices Dev",
  "Kubernetes (AKS) & Cloud-Native Builder",
  "Vue, React & Angular Front-End Dev",
  "CI/CD, Terraform & DevOps Enthusiast",
  "Clean Architecture Advocate",
  "Intern Mentor & Sprint Lead",
  "Team-First Dev Who Owns What She Builds"
];

export default function Hero(){
  const [titleIdx,setTitleIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setTitleIdx(i => (i + 1) % TITLES.length), 2000);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-sm uppercase tracking-widest text-gray-500">// Hi, I'm Caitee</p>
        <h1 className="text-4xl md:text-6xl font-extrabold mt-2 leading-tight">Software Engineer</h1>
        <p className="sr-only">{TITLES.join(". ")}</p>
        <div className="h-8 mt-4 relative" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.div key={titleIdx} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="absolute">
              <span className="text-lg md:text-xl">
                <span className="text-gray-500">I'm a</span> <span className="font-semibold">{TITLES[titleIdx]}</span>
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex gap-2">
          <Button asChild variant="primaryPink"><a href="#projects"><Sparkles className="h-4 w-4 mr-2"/>See projects</a></Button>
          <Button asChild variant="primaryOrange"><a href="docs/Resume-Caitlyn-Smith-nocontact.pdf" target="_blank" rel="noreferrer"><ExternalLink className="h-4 w-4 mr-2"/>Resumé</a></Button>
        </div>
      </div>
      <div>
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