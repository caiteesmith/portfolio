import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Github, ExternalLink, BookOpenText } from "lucide-react";
import { PROJECTS } from "@/data/projects";

const FILTERS = ["All", "Full-Stack", "Backend & Cloud", "Frontend", "Python & Data", "Mobile"];

// Projects with a case study in CaseStudyModal
const CASE_STUDY_IDS = new Set(["polb", "dossier", "mire", "hotlist", "hit", "jobspawn", "sparechange", "chatbots"]);

export default function Projects({ onOpenCaseStudy }) {
  const [filter, setFilter] = useState("All");

  const counts = useMemo(() => {
    const c = { All: PROJECTS.length };
    for (const f of FILTERS.slice(1)) c[f] = PROJECTS.filter((p) => p.categories?.includes(f)).length;
    return c;
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.categories?.includes(filter))),
    [filter]
  );

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter projects">
        {FILTERS.filter((f) => counts[f] > 0).map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={[
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                "ring-1 ring-gray-200 dark:ring-white/10",
                active
                  ? "btn-cta bg-[color:var(--cta-pink)] shadow-sm ring-transparent"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-800/70 dark:text-gray-200 dark:hover:bg-gray-700/70",
              ].join(" ")}
            >
              {f}
              <span className={active ? "opacity-70" : "opacity-50"}>{counts[f]}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid md:grid-cols-2 gap-6">
        <AnimatePresence>
          {filtered.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <Card className="overflow-hidden">
                <CardHeader className="mb-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-xl">{p.title}</CardTitle>
                    {p.wip && (
                      <Badge variant="outline" className="text-amber-500 border-amber-400 text-xs">
                        In Progress
                      </Badge>
                    )}
                  </div>
                  <Badge variant="secondary" className="mt-1">
                    {p.org}
                  </Badge>
                </CardHeader>

                <CardContent>
                  {p.img ? (
                    <img
                      src={p.img}
                      alt={`Screenshot of ${p.title}`}
                      loading="lazy"
                      decoding="async"
                      className="rounded-lg w-full aspect-video object-cover object-top mb-3"
                    />
                  ) : (
                    <div className="rounded-lg w-full aspect-video mb-3 bg-linear-to-br from-pink-300/40 via-violet-300/40 to-amber-300/40 grid place-items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        {p.imgPlaceholder || "Internal Application"}
                      </span>
                    </div>
                  )}

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {p.summary}
                  </p>

                  {p.impact?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.impact.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 text-xs shadow-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Badge key={t} variant="outline">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex flex-wrap gap-2">
                  {p.href && (
                    <Button asChild size="sm" variant="outline">
                      <a href={p.href} target="_blank" rel="noreferrer">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Live
                      </a>
                    </Button>
                  )}

                  {p.code && (
                    <Button asChild size="sm" variant="outline">
                      <a href={p.code} target="_blank" rel="noreferrer">
                        <Github className="h-4 w-4 mr-1" />
                        Code
                      </a>
                    </Button>
                  )}

                  {CASE_STUDY_IDS.has(p.id) && (
                    <Button size="sm" onClick={() => onOpenCaseStudy?.(p.id)}>
                      <BookOpenText className="h-4 w-4 mr-1" />
                      Case study
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
