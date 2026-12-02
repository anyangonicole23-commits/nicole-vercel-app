import { useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, Calculator, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CtaBand } from "@/components/site/CtaBand";
import { cn } from "@/lib/utils";
import { ProjectDetailDialog } from "./practical-portfolio/ProjectDetailDialog";
import {
  getCategorySamples,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type WorkSample,
} from "./practical-portfolio/work-samples";

const CATEGORY_ICONS = {
  executive: BriefcaseBusiness,
  bookkeeping: Calculator,
  automation: Sparkles,
} as const;

export function PracticalPortfolioPage() {
  const [category, setCategory] = useState<PortfolioCategory>("executive");
  const [selectedProject, setSelectedProject] = useState<WorkSample | null>(null);
  const activeSamples = getCategorySamples(category);

  const handleCategoryChange = (value: string) => {
    setCategory(value as PortfolioCategory);
    window.requestAnimationFrame(() => {
      document
        .getElementById("portfolio-category-eyebrow")
        ?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-lavender pb-14 pt-36 sm:pb-20 sm:pt-44">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-28 -top-24 size-80 rounded-full bg-primary-glow/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 left-[8%] size-72 rounded-full bg-gold/15 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow inline-flex items-center gap-3 text-gold-deep">
              <span aria-hidden className="h-px w-8 bg-gradient-gold" />
              Practical Demonstrations
            </p>
            <h1 className="mt-5 text-balance font-display text-5xl font-medium leading-[0.98] text-foreground sm:text-6xl lg:text-7xl">
              Practical Portfolio <span className="text-gradient-royal">&amp; Work Samples</span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Explore realistic examples of executive assistance, bookkeeping administration and
              workflow planning. Every business, person, email and financial figure shown here is
              fictional and created for demonstration.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="border-gold/50 bg-card/70 px-3 py-1 text-gold-deep"
              >
                All examples are practical demonstrations
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                No claimed client projects
              </Badge>
            </div>
          </div>

          <aside
            className="rounded-[1.75rem] border border-gold/30 bg-card/80 p-5 shadow-soft backdrop-blur sm:p-6"
            aria-label="Portfolio overview"
          >
            <p className="eyebrow text-primary">A closer look at the work</p>
            <p className="mt-2 font-display text-3xl text-foreground">
              Organized, practical, reviewable.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {[
                ["19", "work samples"],
                ["3", "skill areas"],
                ["100%", "fictional data"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl bg-secondary/70 p-3">
                  <p className="font-display text-2xl text-primary sm:text-3xl">{value}</p>
                  <p className="mt-1 text-[10px] leading-tight text-muted-foreground sm:text-xs">
                    {label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Interactive views let you review sample records, message drafts, task statuses and
              conceptual workflow steps.
            </p>
          </aside>
        </div>
      </section>

      <section className="py-16 sm:py-24" aria-label="Portfolio categories">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p id="portfolio-category-eyebrow" className="eyebrow scroll-mt-28 text-gold-deep">
              Three areas of support
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl text-foreground sm:text-5xl">
              Explore the practical work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Choose a category to open its project cards. Each card includes the business problem,
              work performed, tools and final result.
            </p>
          </div>

          <Tabs value={category} onValueChange={handleCategoryChange}>
            <TabsList
              aria-label="Practical portfolio categories"
              className="grid h-auto w-full grid-cols-1 gap-3 bg-transparent p-0 sm:grid-cols-3"
            >
              {PORTFOLIO_CATEGORIES.map((item) => {
                const Icon = CATEGORY_ICONS[item.id];
                const count = getCategorySamples(item.id).length;
                return (
                  <TabsTrigger
                    key={item.id}
                    value={item.id}
                    className="flex min-h-24 w-full items-start justify-between gap-3 whitespace-normal rounded-2xl border border-border bg-card px-4 py-4 text-left shadow-soft transition data-[state=active]:border-primary/35 data-[state=active]:bg-secondary/70 data-[state=active]:text-foreground data-[state=active]:shadow-elegant sm:min-h-32 sm:flex-col sm:justify-between sm:p-5"
                  >
                    <span className="flex min-w-0 items-start gap-3 sm:items-center">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-royal text-primary-foreground">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium leading-snug">{item.label}</span>
                        <span className="mt-1 hidden text-xs font-normal leading-relaxed text-muted-foreground sm:block">
                          {item.description}
                        </span>
                      </span>
                    </span>
                    <Badge
                      variant="outline"
                      className="shrink-0 border-gold/40 bg-card text-xs text-gold-deep"
                    >
                      {count} samples
                    </Badge>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {PORTFOLIO_CATEGORIES.map((item) => {
              const samples = getCategorySamples(item.id);
              return (
                <TabsContent
                  key={item.id}
                  value={item.id}
                  className="mt-10 focus-visible:outline-none"
                >
                  <div className="mb-6 flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="eyebrow text-gold-deep">{item.label}</p>
                      <h2 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
                        {samples.length} practical demonstrations
                      </h2>
                    </div>
                    <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  {item.id === "automation" && (
                    <p className="mb-5 rounded-xl border border-gold/30 bg-gold/10 p-3 text-xs leading-relaxed text-gold-deep">
                      Automation examples are conceptual walkthroughs only. Make.com, Zapier, Google
                      Workspace and AI tools are not connected to this website.
                    </p>
                  )}
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {samples.map((sample) => (
                      <WorkSampleCard key={sample.id} sample={sample} onView={setSelectedProject} />
                    ))}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>

      <CtaBand />
      <ProjectDetailDialog project={selectedProject} onOpenChange={setSelectedProject} />
    </>
  );
}

function WorkSampleCard({
  sample,
  onView,
}: {
  sample: WorkSample;
  onView: (sample: WorkSample) => void;
}) {
  const Icon = sample.icon;
  return (
    <article className="h-full">
      <Card className="card-premium flex h-full flex-col overflow-hidden border-gold/15 p-0 shadow-soft">
        <CardHeader className="gap-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-gradient-royal text-primary-foreground shadow-soft">
              <Icon aria-hidden className="size-5" />
            </span>
            <Badge variant="secondary" className="text-[10px] font-medium">
              Practical Demonstration
            </Badge>
          </div>
          <CardTitle>
            <h3 className="font-display text-2xl font-medium leading-tight text-foreground">
              {sample.title}
            </h3>
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed">{sample.problem}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col px-5 pb-5 pt-0 sm:px-6 sm:pb-6">
          <div className="border-t border-border pt-4">
            <p className="eyebrow text-primary">Task performed</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sample.task}</p>
          </div>
          <div className="mt-4">
            <p className="eyebrow text-gold-deep">Tools used</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {sample.tools.map((tool) => (
                <Badge key={tool} variant="outline" className="font-normal">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
          <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed">
            <span className="font-medium text-foreground">Final result: </span>
            <span className="text-muted-foreground">{sample.result}</span>
          </p>
        </CardContent>
        <CardFooter className="px-5 pb-5 pt-0 sm:px-6 sm:pb-6">
          <Button
            type="button"
            variant="elegant"
            className={cn("w-full")}
            onClick={() => onView(sample)}
          >
            View Project <ArrowUpRight data-icon="inline-end" />
          </Button>
        </CardFooter>
      </Card>
    </article>
  );
}
