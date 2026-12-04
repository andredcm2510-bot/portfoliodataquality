import { Layout } from "@/components/Layout";
import { ProjectListItem } from "@/components/ProjectListItem";
import { useLanguage } from "@/contexts/LanguageContext";
import { projects } from "@/data/projects";

const workHeaderCopy = {
  en: {
    title: "Selected Projects",
    subtitle: "Practical case studies focused on improving data accuracy, consistency, and reliability.",
  },
  es: {
    title: "Proyectos Seleccionados",
    subtitle: "Casos prácticos enfocados en mejorar la precisión, consistencia y confiabilidad de los datos.",
  },
};

const Work = () => {
  const { language } = useLanguage();
  const header = workHeaderCopy[language];

  return (
    <Layout showEchelonFooter>
      {/* Header */}
      <section className="container-wide pt-16 md:pt-24 pb-12 md:pb-16 space-y-6">
        <h1 className="font-display text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.95] animate-fade-in-up">
          {header.title}
        </h1>
        <p
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          {header.subtitle}
        </p>
      </section>

      {/* Project List */}
      <section className="pb-24">
        {projects.map((project, index) => (
          <ProjectListItem
            key={project.id}
            project={project}
            language={language}
            index={index}
          />
        ))}
      </section>
    </Layout>
  );
};

export default Work;
