import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/Layout";
import { CaseStudySection } from "@/components/CaseStudySection";
import { ProjectEvidenceGallery } from "@/components/ProjectEvidenceGallery";
import { ProjectFilesCard } from "@/components/ProjectFilesCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { projects } from "@/data/projects";

const sectionCopy = {
  en: {
    category: "Category",
    projectType: "Project Type",
    tools: "Tools",
    notice: "Notice",
    back: "Back to projects",
    sections: {
      overview: "Project Overview",
      problem: "Business Problem",
      objectives: "Objectives",
      dataset: "Dataset & Technical Scope",
      methodology: "Methodology",
      cleaning: "Data Cleaning Process",
      validation: "Validation Rules",
      codeExamples: "Code & Execution Examples",
      results: "Results & Quality Indicators",
      limitations: "Limitations",
      screenshots: "Project Screenshots",
      files: "Downloadable Deliverables",
    },
  },
  es: {
    category: "Categoría",
    projectType: "Tipo de Proyecto",
    tools: "Herramientas",
    notice: "Aclaración",
    back: "Volver a proyectos",
    sections: {
      overview: "Resumen del Proyecto",
      problem: "Problema de Negocio",
      objectives: "Objetivos",
      dataset: "Conjunto de Datos y Alcance Técnico",
      methodology: "Metodología",
      cleaning: "Proceso de Limpieza de Datos",
      validation: "Reglas de Validación",
      codeExamples: "Ejemplos de Código y Ejecución",
      results: "Resultados e Indicadores de Calidad",
      limitations: "Limitaciones",
      screenshots: "Capturas del Proyecto",
      files: "Entregables Descargables",
    },
  },
};

const Project = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  const t = sectionCopy[language];
  let sectionCounter = 0;
  const nextIndex = () => String(++sectionCounter).padStart(2, "0");

  return (
    <Layout noPadding headerRevealMode showEchelonFooter>
      {/* Hero - Full Screen */}
      <section className="relative h-dvh overflow-hidden bg-background">
        <img
          src={project.coverImage}
          alt={project.title[language]}
          className="absolute inset-0 w-full h-full object-contain opacity-25 p-6 sm:p-12"
        />
        <div className="absolute inset-0 bg-background/60" />
        
        {/* Centered Title */}
        <div className="absolute inset-0 flex items-center justify-center z-10 px-6">
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground text-center leading-[0.95] max-w-5xl animate-fade-in">
            {project.title[language]}
          </h1>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-8 left-0 right-0 z-10 container-wide">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
            <div className="text-label text-foreground/80">
              {project.projectType[language]}
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tools[language].map((tool) => (
                <span
                  key={tool}
                  className="text-[10px] md:text-xs uppercase tracking-widest px-3 py-1 border border-foreground/30 text-foreground/80"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Metadata & Disclaimer */}
      <section className="container-wide pt-16 md:pt-24 pb-12 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <p className="text-label mb-2">{t.category}</p>
            <p className="text-base text-foreground">{project.category[language]}</p>
          </div>
          <div>
            <p className="text-label mb-2">{t.projectType}</p>
            <p className="text-base text-foreground">{project.projectType[language]}</p>
          </div>
          <div>
            <p className="text-label mb-2">{t.tools}</p>
            <div className="flex flex-wrap gap-2">
              {project.tools[language].map((tool) => (
                <span key={tool} className="text-xs uppercase tracking-widest border border-separator px-3 py-1">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-l-2 border-foreground pl-5 py-1">
          <p className="text-label mb-1">{t.notice}</p>
          <p className="text-sm md:text-base text-foreground/90 leading-relaxed">
            {project.disclaimer[language]}
          </p>
        </div>
      </section>

      {/* Structured Case Study Sections */}
      <div className="container-wide pb-12">
        <CaseStudySection index={nextIndex()} title={t.sections.overview}>
          <p>{project.overview[language]}</p>
        </CaseStudySection>

        <CaseStudySection index={nextIndex()} title={t.sections.problem}>
          <p>{project.problemStatement[language]}</p>
        </CaseStudySection>

        <CaseStudySection index={nextIndex()} title={t.sections.objectives}>
          <ul className="space-y-3 list-disc pl-5">
            {project.objectives[language].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CaseStudySection>

        <CaseStudySection index={nextIndex()} title={t.sections.dataset}>
          <p>{project.dataset[language]}</p>
        </CaseStudySection>

        <CaseStudySection index={nextIndex()} title={t.sections.methodology}>
          <ol className="space-y-3 list-decimal pl-5">
            {project.methodology[language].map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </CaseStudySection>

        <CaseStudySection index={nextIndex()} title={t.sections.cleaning}>
          <ul className="space-y-3 list-disc pl-5">
            {project.dataCleaningProcess[language].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CaseStudySection>

        <CaseStudySection index={nextIndex()} title={t.sections.validation}>
          <ul className="space-y-3 list-disc pl-5">
            {project.validationRules[language].map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </CaseStudySection>

        {project.codeExamples && project.codeExamples.length > 0 && (
          <CaseStudySection index={nextIndex()} title={t.sections.codeExamples}>
            <div className="space-y-8">
              {project.codeExamples.map((example) => (
                <div key={example.title.en} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {example.title[language]}
                    </h3>
                    <span className="text-label">{example.language}</span>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground">
                    {example.description[language]}
                  </p>
                  <pre className="bg-secondary/40 border border-separator p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono text-foreground leading-relaxed">
                    <code>{example.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          </CaseStudySection>
        )}

        <CaseStudySection index={nextIndex()} title={t.sections.results}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
            {project.results.map((metric) => (
              <div key={metric.label.en} className="border border-separator p-5 space-y-2">
                <p className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                  {metric.value}
                </p>
                <p className="text-sm text-muted-foreground leading-snug">
                  {metric.label[language]}
                </p>
              </div>
            ))}
          </div>
          {project.resultsNote && (
            <p className="text-sm md:text-base text-muted-foreground pt-2">
              {project.resultsNote[language]}
            </p>
          )}
        </CaseStudySection>

        <CaseStudySection index={nextIndex()} title={t.sections.limitations}>
          <ul className="space-y-3 list-disc pl-5">
            {project.limitations[language].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CaseStudySection>

        <CaseStudySection index={nextIndex()} title={t.sections.screenshots}>
          <ProjectEvidenceGallery items={project.evidenceGallery} language={language} />
        </CaseStudySection>

        <CaseStudySection index={nextIndex()} title={t.sections.files}>
          <ProjectFilesCard deliverables={project.deliverables} language={language} />
        </CaseStudySection>
      </div>

      {/* Back Link */}
      <section className="container-wide py-12 border-t border-separator">
        <Link
          to="/work"
          className="inline-flex items-center gap-3 text-muted-foreground hover-highlight group"
        >
          <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
          <span>{t.back}</span>
        </Link>
      </section>
    </Layout>
  );
};

export default Project;
