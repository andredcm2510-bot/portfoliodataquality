import { ReactNode } from "react";

interface CaseStudySectionProps {
  index: string;
  title: string;
  children: ReactNode;
}

export function CaseStudySection({ index, title, children }: CaseStudySectionProps) {
  return (
    <section className="border-t border-separator py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
        <div className="md:col-span-4 space-y-2">
          <span className="text-label block">{index}</span>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            {title}
          </h2>
        </div>
        <div className="md:col-span-8 text-base md:text-lg leading-relaxed text-muted-foreground space-y-4">
          {children}
        </div>
      </div>
    </section>
  );
}