import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface HeroStat {
  label: string;
  value: string;
  icon?: ReactNode;
  note?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  stats?: HeroStat[];
  aside?: ReactNode;
  className?: string;
}

const PageHero = ({ eyebrow, title, description, stats = [], aside, className }: PageHeroProps) => {
  return (
    <section className={cn("page-hero", className)}>
      <div className="relative flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground md:text-base">{description}</p>
        </div>

        {aside ? <div className="xl:min-w-[260px]">{aside}</div> : null}
      </div>

      {stats.length > 0 ? (
        <div className="relative mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="panel-muted min-w-0 p-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                {stat.icon ? <span className="text-primary">{stat.icon}</span> : null}
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">{stat.label}</span>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight">{stat.value}</p>
              {stat.note ? <p className="mt-1 text-xs text-muted-foreground">{stat.note}</p> : null}
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
};

export default PageHero;
