import Badge from "@/components/ui/Badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { INTERESTS } from "@/data/interests";
import { CURRENTLY } from "@/data/currently";

// Fun facts with a {done, total} show a progress bar on hover or focus.
const FUN_FACTS = [
  { text: "🚗 Drives a 2020 Subaru WRX STI" },
  { text: "🏍️ Rides a 2026 Yamaha MT-03" },
  { text: "🏔️ Hiked 36/46 ADK High Peaks", done: 36, total: 46 },
  { text: "🔥 13/23 ADK Fire Towers", done: 13, total: 23 },
  { text: "⛰️ 3/33 Catskill 3500", done: 3, total: 33 },
  { text: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Traveled to Scotland" },
  { text: "🇮🇪 Traveled to Ireland" },
  { text: "🇯🇵 Traveled to Japan" },
  { text: "🇨🇦 Traveled to Banff" },
  { text: "🍣 Addicted to poke bowls" },
  { text: "🎸 Lover of Sleep Token" },
  { text: "🎮 Gamer of Skyrim, Fallout 4, Overwatch" },
];

export default function About() {
  return (
    <div className="grid md:grid-cols-3 gap-6 items-start">
      <div className="md:col-span-2 space-y-6">
        {/* Background */}
        <Card>
          <CardHeader className="mb-2">
            <CardTitle>Background</CardTitle>
            <CardDescription>Engineer · Photographer · Mountaineer</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pb-4">
            <p>
              I spent a decade building websites before I ever wrote a microservice. Now I'm a full-stack
              engineer at Valley Bank, building C#/.NET services on Azure and Kubernetes with Vue, React,
              or Angular on top. I went from intern to AVP in six months, and since then I've shipped 22
              microservices, replaced a $60K/year vendor tool with something we built in-house, and
              started leading a new online banking enrollment platform.
            </p>

            <p>
              I care most about the things that keep software from becoming a problem later: clear
              requirements, real test coverage, logs you can actually search during an incident, and
              documentation the next person will read. I write the solution design, the runbook, and the
              onboarding guide, because someone always ends up needing them.
            </p>

            <p>
              I also mentor our interns, from their first user story to their first deployed service, and
              it's one of my favorite parts of the job. My web and design background still shows up
              everywhere: I care how things feel to use, whether the user is a customer or another
              developer calling my API.
            </p>

            <p>
              Outside of code, I'm a{" "}
              <a href="https://www.caiteesmithphotography.com/" target="_blank" rel="noreferrer" style={{ "--link": "#ff85a7", "--link-hover": "#ff8a52" }}>
                wedding photographer
              </a>
              , which is basically project management with higher stakes and better cake. When I'm not
              shooting, I'm hiking the Adirondacks, snowboarding, or out on my motorcycle. I've lived in
              New York, New Jersey, Texas, Louisiana, and Indiana, which taught me to adapt fast and
              connect with just about anyone.
            </p>
          </CardContent>
        </Card>

        {/* Currently */}
        <Card>
          <CardHeader className="mb-2">
            <CardTitle>Currently</CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            <ul className="grid sm:grid-cols-3 gap-4 text-sm">
              {CURRENTLY.map((c) => (
                <li key={c.label} className="flex gap-2">
                  <span aria-hidden="true">{c.emoji}</span>
                  <span>
                    <span className="font-semibold">{c.label}:</span>{" "}
                    <span className="text-gray-600 dark:text-gray-400">{c.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        {/* Interests */}
        <Card>
          <CardHeader className="mb-2">
            <CardTitle>Hobbies & Interests</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2 pb-4">
            {INTERESTS.map((i) => (
              <Badge key={i} variant="secondary">{i}</Badge>
            ))}
          </CardContent>
        </Card>

        {/* Fun Facts */}
        <Card>
          <CardHeader className="mb-2">
            <CardTitle>Fun Facts</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2 pb-4">
            {FUN_FACTS.map((f) =>
              f.total ? (
                <span
                  key={f.text}
                  tabIndex={0}
                  className="group relative inline-flex flex-col rounded-full outline-none"
                  title={`${Math.round((f.done / f.total) * 100)}% complete`}
                >
                  <Badge variant="secondary">{f.text}</Badge>
                  <span
                    aria-hidden="true"
                    className="absolute left-3 right-3 -bottom-1.5 h-1 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden opacity-0 scale-x-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-x-100 group-focus-visible:opacity-100 group-focus-visible:scale-x-100"
                  >
                    <span
                      className="block h-full rounded-full bg-linear-to-r from-pink-500 via-violet-500 to-amber-500 origin-left scale-x-0 transition-transform duration-700 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                      style={{ width: `${(f.done / f.total) * 100}%` }}
                    />
                  </span>
                  <span className="sr-only">{`, ${Math.round((f.done / f.total) * 100)}% complete`}</span>
                </span>
              ) : (
                <Badge key={f.text} variant="secondary">{f.text}</Badge>
              )
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}