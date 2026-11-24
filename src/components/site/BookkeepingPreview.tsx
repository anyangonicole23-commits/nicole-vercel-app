import { ArrowDownLeft, ArrowUpRight, Check, FileSpreadsheet } from "lucide-react";
import { cn } from "@/lib/utils";

/** A lightweight, image-free preview for the fictional bookkeeping sample project. */
export function BookkeepingPreview({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("relative isolate flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-lavender p-5 sm:p-8", className)} aria-label="Fictional bookkeeping dashboard sample">
      <div aria-hidden className="absolute -right-16 -top-20 size-56 rounded-full bg-primary-glow/20 blur-3xl" />
      <div aria-hidden className="absolute -bottom-20 -left-16 size-56 rounded-full bg-gold/30 blur-3xl" />
      <div className="relative w-full max-w-md rotate-[-1.5deg] rounded-2xl border border-gold/30 bg-card p-4 shadow-elegant transition-transform duration-700 group-hover:rotate-0 sm:p-5">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-gradient-royal text-primary-foreground"><FileSpreadsheet className="size-4" /></span>
            <div><p className="text-xs font-medium text-foreground">Aster & Co. Studio</p><p className="text-[10px] text-muted-foreground">Sample records · November</p></div>
          </div>
          <span className="rounded-full bg-gold/20 px-2 py-1 text-[9px] font-medium uppercase tracking-wider text-gold-deep">Demo data</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[["Income", "$4,950", "up"], ["Expenses", "$1,165", "down"], ["Net", "$3,785", "up"]].map(([label, value, direction]) => (
            <div key={label} className="rounded-xl bg-secondary/70 p-2.5">
              <p className="text-[9px] uppercase tracking-wider text-muted-foreground">{label}</p>
              <p className="mt-1 font-display text-lg leading-none text-primary sm:text-xl">{value}</p>
              {direction === "up" ? <ArrowUpRight className="mt-1 size-3 text-gold-deep" /> : <ArrowDownLeft className="mt-1 size-3 text-gold-deep" />}
            </div>
          ))}
        </div>
        {!compact && (
          <div className="mt-3 space-y-2">
            {[["Client retainer", "Income", "+$2,400"], ["Software", "Operations", "−$185"], ["Contractor support", "Services", "−$620"]].map(([name, category, amount]) => (
              <div key={name} className="flex items-center gap-2 text-[10px] sm:text-xs">
                <Check className="size-3 shrink-0 text-gold-deep" />
                <span className="truncate text-foreground">{name}</span>
                <span className="ml-auto hidden rounded-full bg-lavender px-2 py-0.5 text-[9px] text-primary sm:inline">{category}</span>
                <span className="w-14 text-right font-medium text-foreground">{amount}</span>
              </div>
            ))}
          </div>
        )}
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-secondary"><div className="h-full w-4/5 rounded-full bg-gradient-royal" /></div>
        <p className="mt-2 text-[9px] text-muted-foreground">6 of 6 sample transactions reviewed</p>
      </div>
    </div>
  );
}
