import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CREATIVE_SERVICES, SERVICES, SERVICE_DIVISIONS, type Service } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { BookkeepingSection, BookkeepingSkills } from "./BookkeepingSection";

export function ServicesSection({ headingAs = "h2", first = false }: { headingAs?: "h1" | "h2"; first?: boolean }) {
  return (
    <section className={cn("relative overflow-hidden bg-gradient-lavender py-24 sm:py-32", first && "pt-36 sm:pt-44")} aria-label="Services">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 gold-hairline opacity-50" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          as={headingAs}
          eyebrow="Professional services"
          title={first ? <>Four divisions. One <em className="text-gradient-royal">organized partner.</em></> : <>Support for every moving part of your <em className="text-gradient-royal">business.</em></>}
          intro="Executive support, AI-powered automation, bookkeeping support and creative digital services — brought together with organized, proactive and detail-oriented care."
        />

        {!first ? <DivisionOverview /> : <DetailedServices />}
      </div>
    </section>
  );
}

function DivisionOverview() {
  return (
    <div className="mt-16 grid gap-6 md:grid-cols-2">
      {SERVICE_DIVISIONS.map((division, index) => {
        const Icon = division.icon;
        return (
          <Reveal key={division.id} delay={index * 90} className="h-full">
            <article className="card-premium group flex h-full flex-col p-7 sm:p-8">
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-royal text-primary-foreground shadow-elegant transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105"><Icon className="size-6" /></span>
                <span className="font-display text-4xl italic text-gold">{division.number}</span>
              </div>
              <h3 className="mt-7 text-3xl text-foreground">{division.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{division.summary}</p>
              <ul className="my-6 space-y-2.5 text-sm text-foreground/85">
                {division.highlights.map((item) => <li key={item} className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-deep" />{item}</li>)}
              </ul>
              <Button asChild variant="elegant" className="mt-auto w-full sm:w-auto">
                <Link to="/services" hash={division.id}>Explore this division <ArrowUpRight /></Link>
              </Button>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

function DetailedServices() {
  const executive = SERVICES.filter((service) => service.slug !== "ai");
  const automation = SERVICES.filter((service) => service.slug === "ai");
  return (
    <div className="mt-20 space-y-24 sm:space-y-28">
      <DivisionBlock id="executive-support" number="01" title="Executive & Administrative Support" intro="Proactive, dependable assistance for CEOs, founders, consultants and growing teams who need a reliable right hand.">
        <ServiceGrid services={executive} />
      </DivisionBlock>

      <DivisionBlock id="ai-automation" number="02" title="AI & Workflow Automation" intro="Practical AI assistance and connected workflows that reduce repetitive administration while keeping human judgement in the loop.">
        <ServiceGrid services={automation} featured />
        <div className="mt-6 text-center"><Button asChild variant="elegant" size="lg"><Link to="/automation">Explore AI & automation <ArrowRight /></Link></Button></div>
      </DivisionBlock>

      <div>
        <BookkeepingSection />
        <BookkeepingSkills />
      </div>

      <DivisionBlock id="creative-digital" number="04" title="Creative & Digital Services" intro="Thoughtful design and digital content that help your business show up with clarity, consistency and confidence.">
        <ServiceGrid services={CREATIVE_SERVICES} />
      </DivisionBlock>
    </div>
  );
}

function DivisionBlock({ id, number, title, intro, children }: { id: string; number: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-28">
      <Reveal className="mb-10 max-w-3xl">
        <p className="eyebrow inline-flex items-center gap-3 text-gold-deep"><span className="h-px w-8 bg-gradient-gold" /> Division {number}</p>
        <h2 className="mt-5 text-4xl text-foreground sm:text-5xl">{title}</h2>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
      </Reveal>
      {children}
    </div>
  );
}

function ServiceGrid({ services, featured = false }: { services: Service[]; featured?: boolean }) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-2 lg:grid-cols-3", featured && "lg:grid-cols-1")}>
      {services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} featured={featured} />)}
    </div>
  );
}

function ServiceCard({ service, index, featured }: { service: Service; index: number; featured: boolean }) {
  const Icon = service.icon;
  return (
    <Reveal delay={(index % 3) * 90} as="article" className="h-full">
      <div id={service.slug} className={cn("card-premium group flex h-full scroll-mt-28 flex-col overflow-hidden p-6 sm:p-7", featured && "lg:grid lg:grid-cols-[1fr_1.2fr] lg:gap-10")}>
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-lavender opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100" />
        <div className="relative">
          <div className="flex items-start justify-between">
            <span className="grid size-14 place-items-center rounded-2xl bg-gradient-royal text-primary-foreground shadow-elegant transition-transform duration-500 group-hover:scale-105"><Icon className="size-6" aria-hidden /></span>
            <span className="font-display text-4xl italic text-gold">{service.number}</span>
          </div>
          <h3 className="mt-7 text-2xl text-foreground sm:text-3xl">{service.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
        </div>
        <div className="relative flex flex-1 flex-col">
          <div className="my-6 gold-hairline opacity-60" />
          <ul className="space-y-2.5 text-sm text-foreground/85">
            {service.items.map((item) => <li key={item} className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-deep" />{item}</li>)}
          </ul>
          <Link to="/contact" className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-primary transition-colors hover:text-gold-deep">
            Enquire about this service <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
