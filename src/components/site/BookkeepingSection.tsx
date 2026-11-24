import { Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, Check, FileCheck2, ReceiptText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BOOKKEEPING_DEVELOPING, BOOKKEEPING_PRACTICAL, BOOKKEEPING_TASKS } from "@/lib/content";
import { Reveal } from "./Reveal";

export function BookkeepingSection() {
  return (
    <div className="scroll-mt-28" id="bookkeeping">
      <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-card shadow-elegant">
        <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-lavender blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 -left-24 size-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-14">
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-3 text-gold-deep"><span className="h-px w-8 bg-gradient-gold" /> Division 03</p>
            <h2 className="mt-5 text-4xl text-foreground sm:text-5xl">Your Business Numbers, <em className="text-gradient-royal">Organized.</em></h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              I provide organized bookkeeping support to help businesses maintain clear, accurate, and up-to-date financial records. Through careful recordkeeping, transaction organization, and financial tracking, I help business owners stay organized and better prepared to make business decisions.
            </p>
            <div className="mt-7 flex items-start gap-3 rounded-2xl bg-secondary/70 p-4 text-sm text-secondary-foreground">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-gold-deep" />
              <p>Careful administrative bookkeeping support, with transparent records and no exaggerated claims. Financial examples on this site are demonstrations only.</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <article className="card-premium group relative bg-gradient-lavender p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-royal text-primary-foreground shadow-elegant transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
                  <Calculator className="size-6" aria-hidden />
                </span>
                <span className="rounded-full border border-gold/40 bg-card/70 px-3 py-1 text-xs text-gold-deep">10 support areas</span>
              </div>
              <h3 className="mt-6 text-3xl text-foreground">Bookkeeping Support</h3>
              <p className="mt-2 text-sm text-muted-foreground">A clear, consistent system for everyday business records.</p>
              <ul className="mt-6 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                {BOOKKEEPING_TASKS.map((task) => (
                  <li key={task} className="flex items-start gap-2.5 text-sm leading-snug text-foreground/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden />{task}
                  </li>
                ))}
              </ul>
              <Button asChild variant="hero" size="lg" className="mt-8 w-full sm:w-auto">
                <Link to="/contact">Get Bookkeeping Support <ArrowRight /></Link>
              </Button>
            </article>
          </Reveal>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {[
          { icon: ReceiptText, title: "Organized records", text: "Transactions, invoices and supporting documents kept structured and easy to review." },
          { icon: FileCheck2, title: "Clear follow-through", text: "Receivables, payables and reconciliation checks tracked with consistent routines." },
          { icon: Calculator, title: "Useful summaries", text: "Basic spreadsheet summaries that make the sample numbers easier to understand." },
        ].map(({ icon: Icon, title, text }, index) => (
          <Reveal key={title} delay={index * 80} className="card-premium p-6">
            <Icon className="size-5 text-gold-deep" aria-hidden />
            <h3 className="mt-4 text-2xl text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function BookkeepingSkills() {
  return (
    <div className="mt-20 rounded-[2rem] bg-gradient-plum p-7 text-plum-foreground sm:p-10 lg:p-12">
      <div className="max-w-3xl">
        <p className="eyebrow text-gold">Bookkeeping tools & skills</p>
        <h2 className="mt-4 text-4xl sm:text-5xl">Building capability <em className="text-gradient-gold">with honesty.</em></h2>
        <p className="mt-5 leading-relaxed text-plum-muted">A transparent distinction between the spreadsheet tools I use hands-on and the bookkeeping competencies I am actively developing through practice and fictional sample projects.</p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl border border-gold/25 glass-dark p-6">
          <div className="flex items-center justify-between gap-3"><h3 className="text-2xl">Practical experience</h3><span className="rounded-full bg-gold/20 px-3 py-1 text-xs text-gold">Hands-on</span></div>
          <ul className="mt-5 space-y-4">
            {BOOKKEEPING_PRACTICAL.map((skill) => <li key={skill.name}><p className="font-medium">{skill.name}</p><p className="mt-1 text-sm leading-relaxed text-plum-muted">{skill.detail}</p></li>)}
          </ul>
        </div>
        <div className="rounded-2xl border border-gold/25 glass-dark p-6">
          <div className="flex items-center justify-between gap-3"><h3 className="text-2xl">Developing skills</h3><span className="rounded-full bg-gold/20 px-3 py-1 text-xs text-gold">Learning & practice</span></div>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {BOOKKEEPING_DEVELOPING.map((skill) => <li key={skill.name} className="rounded-xl border border-plum-foreground/10 p-4"><p className="font-medium">{skill.name}</p><p className="mt-1 text-sm leading-relaxed text-plum-muted">{skill.detail}</p></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
