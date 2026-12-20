"use client";

import { useEffect, useMemo, useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

/** ----------------------------
 *  Data
 *  ---------------------------- */
const ROLES = [
  {
    role: "Software Engineer, AVP",
    org: "Valley Bank",
    when: "Jan 2025 - now",
    logo: "vb",
    chips: [
      ".NET 10",
      "C#",
      "ASP.NET Core",
      "Vue 3",
      "Azure Functions",
      "SQL Server",
      "MySQL",
      "Cosmos DB",
      "Azure Blob Storage",
      "Azure Service Bus",
      "Microservices",
      "REST APIs",
      "OpenAPI/Swagger",
      "Clean Architecture",
      "Entra ID SSO",
      "Azure DevOps",
      "Terraform",
      "CI/CD",
      "Docker",
      "Kubernetes (AKS)",
      "Helm",
      "Key Vault",
      "Grafana & Loki",
      "Structured Logging",
      "App Insights",
      "Python",
      "FastAPI",
      "NUnit",
      "Moq",
      "Vitest",
      "Mentorship",
      "Scrum"
    ],
    impact: [
      "Built and deployed 22 microservices across five production systems, maintaining 80%+ unit test coverage across all of them",
      "Eliminated a $60K/year vendor contract by architecting and shipping MIRE, a full-stack report viewer that replaced a legacy desktop app and serves TBs of mainframe reports through five AKS microservices (Vue 3, ASP.NET Core, Python/FastAPI, Azure Blob Storage) with Entra ID SSO, large-file streaming, and in-file search",
      "Leading the bank's new online banking enrollment platform to reduce account takeover fraud: nine AKS microservices powering customer enrollment and an internal Review Queue, integrating IBS, Alloy, Prove, and Q2, with a Technical Solution Design authored for architecture review board approval",
      "Built the bank's first IBS core banking microservice deployed to AKS",
      "Delivered 6+ C# Azure Function microservices behind VITALDash that let the NOC broadcast outage alerts to all ~2,500 employees across 157 products, using Cosmos DB and Azure Service Bus, with Terraform and Azure DevOps CI/CD",
      "Built two C# Hotlist verification microservices for the bank's Defi integration, screening customers against tens of thousands of regulated fraud records spanning decades, with multi-criteria matching and layered validation",
      "Served as solution architect for a Streamlit/DataRobot chatbot, producing a technical solution design and system diagrams, then productionized it by containerizing it and deploying to AKS via Azure DevOps pipelines",
      "Lead and mentor two technical interns across projects: writing user stories, planning sprints, running daily stand-ups, and pairing across every layer of the stack",
      "Built observability into my services: a Grafana dashboard covering every enrollment platform service, and client-side error logging from Vue UIs into the shared logging database alongside Loki",
      "Diagnosed production incidents across AKS and Azure, including a gateway-wide outage traced to one malformed App Configuration entry, OOMKilled pods, and cascading HttpClient timeouts, using kubectl, App Insights, Grafana, and Loki",
      "Write technical solution designs, OpenAPI specs, onboarding guides, and Application Support runbooks, and maintain audit readiness through CAB submissions in a regulated environment, including resolving a production environment misconfigured against Stage Cosmos DB resources",
      "Automated Python data workflows (ETL, bulk loads with retry and dry-run modes) for syncing product health data into Cosmos DB",
    ]
  },
  {
    role: "Application Development Intern",
    org: "Valley Bank",
    when: "June 2024 - Dec 2024",
    logo: "vb",
    chips: []
  },
  {
    role: "Mobile Application Developer/Digital Marketing Specialist",
    org: "Thorlabs",
    when: "July 2023 - May 2024",
    logo: "thorlabs",
    chips: [
      "Mobile App Redesign",
      "Cross-Platform Development",
      "UI/UX Modernization", 
      "Release Management",
      "Cross-Team Collaboration",
      "Swift (iOS)",
      "Java (Android)",
      "App Store & Play Store",
      "Digital Marketing",
      "Web Design",
      "Website Development",
      "Photography",
      "Social Media Content"
    ],
    impact: [
      "Led redesign and modernization of cross-platform optical calculator apps (iOS & Android) used by global customers",
      "Translated complex optical formulas into accurate, intuitive mobile interactions for non-technical users",
      "Owned release management across App Store and Google Play, including build pipelines, QA workflows, and versioning",
      "Collaborated with optics engineers, product teams, and QA to refine requirements and validate scientific accuracy",
      "Shipped 3 production releases to a global customer base across the App Store and Google Play",
      "Designed and built new modals and pages for the Thorlabs website",
      "Shot professional photography of Thorlabs facilities and for social media posts",
      "Wrote social media posts for the company's channels"
    ]
  },
  {
    role: "Digital Platform Manager",
    org: "Automotive Specialty Wraps",
    when: "Mar 2023 - Nov 2023",
    logo: "asw",
    chips: [
      "Website Optimization",
      "UX Strategy",
      "Technical SEO",
      "Analytics & Insights",
      "Content Optimization",
      "Content Creation",
      "Blog Writing",
      "Conversion-Focused Design",
      "Social Media Management"
    ],
    impact: [
      "Improved website UX and navigation across desktop and mobile to reduce friction and strengthen lead generation",
      "Implemented technical SEO fixes, page speed optimizations, and keyword-driven improvements to increase organic visibility",
      "Produced photo/video content and wrote blog posts to support brand credibility, education, and search performance",
      "Used analytics, heatmaps, and customer behavior insights to refine landing pages, CTAs, and conversion flows",
      "Standardized content structure and on-site messaging to improve clarity, consistency, and user trust"
    ]
  },
  {
    role: "Senior Web Developer",
    org: "HIPB2B",
    when: "May 2013 - Mar 2023",
    logo: "hipb2b",
    chips: [
      "Frontend System Ownership",
      "High-Conversion Landing Pages",
      "SEO & Performance Optimization",
      "CMS Architecture",
      "Long-Term Client Support",
      "Responsive Design",
      "HTML5",
      "CSS3",
      "JavaScript",
      "PHP",
      "WordPress",
      "Webflow"
    ],
    impact: [
      "Owned end-to-end production of 50-100 custom campaign landing pages (HTML, CSS, PHP) and HTML emails per month across 100+ B2B client accounts, with same-day turnaround",
      "Built reusable HTML/CSS templates and modular PHP components to accelerate campaign delivery",
      "Optimized sites for SEO, page speed, and mobile experiences, improving conversion rates across multiple client verticals",
      "Led long-term client support, troubleshooting, and iterative enhancements across multi-year engagements",
      "Collaborated with design and operations teams to translate campaign goals into reliable, on-brand web experiences"
    ]
  },
  {
    role: "Owner, Wedding Photographer",
    org: "Caitee Smith Photography",
    when: "June 2018 - now",
    logo: "csp",
    chips: [
      "Creative Direction",
      "Operations Management",
      "Client Experience",
      "Workflow Automation",
      "Project Management",
      "Process Optimization",
      "Team Coordination",
      "High-Volume Editing",
      "Bookkeeping",
      "Content Strategy"
    ],
    impact: [
      "Run a full-service photography business delivering 15-30 weddings/year with consistently high client satisfaction",
      "Manage end-to-end operations including booking, timelines, day-of execution, editing workflows, and final delivery",
      "Handle all bookkeeping, invoicing, budgeting, and financial planning to maintain profitable operations",
      "Build automated client communication flows, service templates, and repeatable delivery processes",
      "Coordinate second shooters, vendors, and logistics to ensure smooth and on-time execution",
      "Deliver ~1,000 curated images per wedding with reliable, on-schedule turnaround"
    ]
  }
];

/** ----------------------------
 *  Date utils
 *  ---------------------------- */
const MONTHS = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function parseMonthYear(input) {
  const parts = input.trim().split(/\s+/);
  if (parts.length < 2) return null;

  const key = parts[0].slice(0, 3).toLowerCase(); // handles June/July/etc
  const month = MONTHS[key];
  const year = Number(parts[1]);

  if (month === undefined || Number.isNaN(year)) return null;
  return new Date(year, month, 1);
}

function parseWhenRange(when) {
  const [startRaw, endRaw] = when.split("-").map((s) => s.trim());
  const start = parseMonthYear(startRaw);

  const endText = (endRaw || "").toLowerCase();
  const isCurrent = !endRaw || endText === "now" || endText === "present";
  const end = isCurrent ? new Date() : parseMonthYear(endRaw);

  return { start, end, isCurrent };
}

function monthsInclusive(start, end) {
  const startIdx = start.getFullYear() * 12 + start.getMonth();
  const endIdx = end.getFullYear() * 12 + end.getMonth();
  return Math.max(1, endIdx - startIdx + 1);
}

function formatLinkedInTenure(totalMonths) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0 && months > 0) {
    return `${years} yr${years === 1 ? "" : "s"} ${months} mo${
      months === 1 ? "" : "s"
    }`;
  }
  if (years > 0) return `${years} yr${years === 1 ? "" : "s"}`;
  return `${Math.max(1, months)} mo${months === 1 ? "" : "s"}`;
}

function isCurrentRange(when) {
  const w = when.toLowerCase();
  return w.includes("now") || w.includes("present");
}

/** ----------------------------
 *  UI bits
 *  ---------------------------- */
function TenureChip({ when, tenureText }) {
  if (!tenureText) return null;
  const current = isCurrentRange(when);

  const base =
    "inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] shadow-sm";
  const currentCls = [
    "bg-gradient-to-r from-emerald-100/70 to-teal-100/70",
    "dark:from-emerald-900/30 dark:to-teal-900/30",
    "border border-emerald-200/70 dark:border-emerald-800/50",
    "text-emerald-900 dark:text-emerald-100",
  ].join(" ");
  const pastCls = [
    "bg-gradient-to-r from-pink-100/60 via-violet-100/60 to-amber-100/60",
    "dark:from-pink-900/25 dark:via-violet-900/25 dark:to-amber-900/25",
    "border border-white/60 dark:border-white/10",
    "text-gray-800 dark:text-gray-200",
  ].join(" ");

  return (
    <div
      className={`${base} ${current ? currentCls : pastCls}`}
      aria-label="Tenure"
    >
      {current && (
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
      )}
      <span className="font-medium">{current ? "Current" : "Tenure"}</span>
      <span className="font-mono tabular-nums">{tenureText}</span>
    </div>
  );
}

function HighlightsChips({ chips }) {
  const list = chips?.length
    ? chips
    : ["Ownership", "Cross-team collaboration", "Mentorship"];

  return (
    <div className="mt-2 flex flex-wrap gap-2" aria-label="Highlights">
      {list.map((s) => (
        <span
          key={s}
          className="px-2 py-1 text-[11px] rounded-full bg-gray-100 dark:bg-gray-800/60"
        >
          {s}
        </span>
      ))}
    </div>
  );
}

function ImpactRows({ items }) {
  if (!items?.length) return null;

  return (
    <div className="mt-3 space-y-1">
      {items.map((t, i) => (
        <div
          key={`${t}-${i}`}
          className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
        >
          <span className="mt-0.5 text-emerald-500">✓</span>
          <span>{t}</span>
        </div>
      ))}
    </div>
  );
}

function RoleStack({ items }) {
  if (!items?.length) return null;

  return (
    <div className="mt-3 rounded-xl border border-gray-200/60 dark:border-gray-800/60 bg-white/50 dark:bg-black/20">
      {items.map((it, i) => (
        <div
          key={`${it.role}-${it.when}-${i}`}
          className={[
            "flex items-center justify-between gap-3 px-3 py-2",
            i === 0
              ? ""
              : "border-t border-gray-200/60 dark:border-gray-800/60",
          ].join(" ")}
        >
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {it.role}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">
            {it.when}
          </div>
        </div>
      ))}
    </div>
  );
}

function RoleCard({ item, tenureText, childrenBottom }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="mb-2">
        <CardTitle className="text-lg">{item.title}</CardTitle>
        <CardDescription>{item.subtitle}</CardDescription>
      </CardHeader>

      <CardContent className="flex items-start gap-3 pb-4">
        <BrandLogo name={item.logo} alt={item.subtitle} />

        <div className="space-y-2 flex-1">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {item.when}
          </p>

          <TenureChip when={item.when} tenureText={tenureText} />

          {childrenBottom ? (
            childrenBottom
          ) : (
            <>
              <HighlightsChips chips={item.chips} />
              <ImpactRows items={item.impact} />
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/** ----------------------------
 *  Card builders
 *  ---------------------------- */
function buildValleyGroupCard(valleyRoles, nowTick) {
  const ranges = valleyRoles
    .map((r) => ({ r, parsed: parseWhenRange(r.when) }))
    .filter((x) => x.parsed.start && x.parsed.end);

  if (!ranges.length) return null;

  const starts = ranges.map((x) => x.parsed.start);
  const ends = ranges.map((x) =>
    x.parsed.isCurrent ? new Date(nowTick) : x.parsed.end
  );

  const overallStart = starts.reduce(
    (min, d) => (d < min ? d : min),
    starts[0]
  );
  const overallEnd = ends.reduce((max, d) => (d > max ? d : max), ends[0]);

  const overallTenure = formatLinkedInTenure(
    monthsInclusive(overallStart, overallEnd)
  );

  const mergedChips = Array.from(
    new Set(valleyRoles.flatMap((r) => r.chips || []))
  );

  const mergedImpact = Array.from(
    new Set(
      valleyRoles
        .flatMap((r) => r.impact || [])
        .map((x) => (typeof x === "string" ? x.trim() : ""))
        .filter(Boolean)
    )
  );

  const timeline = [...valleyRoles].sort((a, b) => {
    const pa = parseWhenRange(a.when);
    const pb = parseWhenRange(b.when);
    if (!pa.start || !pb.start) return 0;
    return pb.start - pa.start;
  });

  return {
    type: "group",
    key: "valley-bank-group",
    subtitle: "Valley Bank",
    title: "Software Engineer, AVP",
    when: "June 2024 - now",
    logo: "vb",
    chips: mergedChips,
    impact: mergedImpact,
    tenureOverride: overallTenure,
    timeline: timeline.map((t) => ({ role: t.role, when: t.when })),
  };
}

/** ----------------------------
 *  Page
 *  ---------------------------- */
export default function Experience() {
  const [nowTick, setNowTick] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 60 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const cards = useMemo(() => {
    const valley = ROLES.filter((r) => r.org === "Valley Bank");
    const others = ROLES.filter((r) => r.org !== "Valley Bank");

    const valleyCard = valley.length
      ? buildValleyGroupCard(valley, nowTick)
      : null;

    const otherCards = others.map((r, idx) => ({
      type: "single",
      key: `${r.org}-${r.role}-${idx}`,
      title: r.role,
      subtitle: r.org,
      when: r.when,
      logo: r.logo,
      chips: r.chips,
      impact: r.impact,
    }));

    return valleyCard ? [valleyCard, ...otherCards] : otherCards;
  }, [nowTick]);

  const tenureByKey = useMemo(() => {
    const map = new Map();

    cards.forEach((c) => {
      if (c.tenureOverride) {
        map.set(c.key, c.tenureOverride);
        return;
      }

      const { start, end, isCurrent } = parseWhenRange(c.when);
      if (!start || !end) return;

      const effectiveEnd = isCurrent ? new Date(nowTick) : end;
      map.set(
        c.key,
        formatLinkedInTenure(monthsInclusive(start, effectiveEnd))
      );
    });

    return map;
  }, [cards, nowTick]);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        {cards.map((c) => {
          const tenureText = tenureByKey.get(c.key);

          if (c.type === "group") {
            return (
              <div key={c.key} className="md:col-span-2">
                <RoleCard
                  item={c}
                  tenureText={tenureText}
                  childrenBottom={
                    <>
                      <HighlightsChips chips={c.chips} />
                      {c.timeline.length > 1 && <RoleStack items={c.timeline} />}
                      <ImpactRows items={c.impact} />
                    </>
                  }
                />
              </div>
            );
          }

          return <RoleCard key={c.key} item={c} tenureText={tenureText} />;
        })}
      </div>
    </div>
  );
}
