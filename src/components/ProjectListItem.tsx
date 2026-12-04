import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Language } from "@/contexts/LanguageContext";
import { CaseStudyProject } from "@/data/projects";

interface ProjectListItemProps {
  project: CaseStudyProject;
  language: Language;
  index: number;
}

export function ProjectListItem({ project, language }: ProjectListItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const ctaLabel = language === "en" ? "View Case Study" : "Ver Caso Práctico";

  return (
    <Link
      to={`/work/${project.id}`}
      className={`group block border-t border-b border-separator transition-colors duration-300 ${
        isHovered ? 'bg-accent' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container-wide py-8 md:py-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Main Info */}
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-widest">
              <span className={isHovered ? "text-accent-foreground/70 font-mono" : "text-muted-foreground font-mono"}>
                {project.number}
              </span>
              <span className={isHovered ? "text-accent-foreground/60" : "text-muted-foreground"} aria-hidden="true">
                /
              </span>
              <span className={isHovered ? "text-accent-foreground" : "text-foreground"}>
                {project.category[language]}
              </span>
              <span className={isHovered ? "text-accent-foreground/60" : "text-muted-foreground"} aria-hidden="true">
                /
              </span>
              <span className={isHovered ? "text-accent-foreground/80" : "text-muted-foreground"}>
                {project.projectType[language]}
              </span>
            </div>

            <h2
              className={`font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight transition-colors duration-300 ${
                isHovered ? "text-accent-foreground" : "text-foreground"
              }`}
            >
              {project.title[language]}
            </h2>

            <p
              className={`text-sm md:text-base leading-relaxed transition-colors duration-300 ${
                isHovered ? "text-accent-foreground/85" : "text-muted-foreground"
              }`}
            >
              {project.description[language]}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {project.tools[language].map((tool) => (
                <span
                  key={tool}
                  className={`text-[10px] md:text-xs uppercase tracking-widest px-3 py-1 border transition-colors duration-300 ${
                    isHovered
                      ? "border-accent-foreground text-accent-foreground"
                      : "border-separator text-muted-foreground"
                  }`}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Action */}
          <div className="flex items-center shrink-0">
            <span
              className={`inline-flex items-center gap-2 text-xs uppercase tracking-widest px-5 py-3 border transition-colors duration-300 ${
                isHovered
                  ? "border-accent-foreground bg-accent-foreground text-accent"
                  : "border-foreground text-foreground"
              }`}
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight size={15} />
            </span>
          </div>

          {/* Hover Image */}
          <div 
            className={`hidden xl:block fixed right-12 top-1/2 -translate-y-1/2 w-[24rem] bg-background border border-separator p-2 shadow-2xl pointer-events-none z-40 transition-all duration-300 ${
              isHovered 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 translate-x-4"
            }`}
          >
            <img
              src={project.coverImage}
              alt={project.title[language]}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
