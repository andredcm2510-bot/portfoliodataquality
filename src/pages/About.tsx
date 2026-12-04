import { User } from "lucide-react";
import { Layout } from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const aboutCopy = {
  en: {
    pageTitle: "About Me",
    bio: [
      "I am a Systems Engineering student at the University of Cartagena, Colombia, with practical experience in data management, information verification, participant registration, and operational support.",
      "My technical background in spreadsheets, SQL, and programming allows me to approach data quality challenges with analytical thinking, attention to detail, and a structured methodology.",
      "My professional focus is data cleaning, validation, standardization, and quality control.",
    ],
    portraitLabel: "Professional Portrait",
    portraitNote: "Space reserved for a real photograph.",
    skillsHeading: "Technical Skills",
    skillGroups: [
      {
        label: "Data Quality",
        items: [
          "Data Cleaning",
          "Data Validation",
          "Data Verification",
          "Data Standardization",
          "Duplicate Detection",
        ],
      },
      {
        label: "Tools",
        items: ["Microsoft Excel", "Google Sheets", "SQL"],
      },
      {
        label: "Programming Foundations",
        items: ["Python", "C++"],
      },
    ],
    experienceHeading: "Professional Experience",
    experience: {
      role: "Protocol Assistant",
      organization: "Incontacto",
      summary:
        "Experience in participant registration, database verification, accreditation, information management, and operational support at corporate and institutional events.",
    },
    educationHeading: "Education",
    education: {
      degree: "Systems Engineering",
      institution: "University of Cartagena",
    },
    certificationsHeading: "Certifications",
    certifications: [
      { title: "Analyze Data with SQL Skill Path", issuer: "Codecademy" },
      { title: "Advanced Spreadsheet Tools", issuer: "SENA" },
      { title: "Introduction to Data Science", issuer: "Santander Open Academy" },
      { title: "Google Artificial Intelligence and Productivity", issuer: "Santander Open Academy" },
      { title: "Implementation of Artificial Intelligence Tools for Productivity Optimization", issuer: "SENA" },
      { title: "Variables and Control Structures in Python", issuer: "SENA" },
    ],
  },
  es: {
    pageTitle: "Sobre Mí",
    bio: [
      "Soy estudiante de Ingeniería de Sistemas en la Universidad de Cartagena, Colombia, con experiencia práctica en gestión de datos, verificación de información, registro de participantes y soporte operativo.",
      "Mi formación técnica en hojas de cálculo, SQL y programación me permite abordar los retos de calidad de datos con pensamiento analítico, atención al detalle y una metodología estructurada.",
      "Mi enfoque profesional se centra en la limpieza, validación, estandarización y control de calidad de datos.",
    ],
    portraitLabel: "Fotografía Profesional",
    portraitNote: "Espacio reservado para incorporar una fotografía real.",
    skillsHeading: "Habilidades Técnicas",
    skillGroups: [
      {
        label: "Calidad de Datos",
        items: [
          "Limpieza de Datos",
          "Validación de Datos",
          "Verificación de Datos",
          "Estandarización de Datos",
          "Detección de Duplicados",
        ],
      },
      {
        label: "Herramientas",
        items: ["Microsoft Excel", "Google Sheets", "SQL"],
      },
      {
        label: "Fundamentos de Programación",
        items: ["Python", "C++"],
      },
    ],
    experienceHeading: "Experiencia Profesional",
    experience: {
      role: "Auxiliar de Protocolo",
      organization: "Incontacto",
      summary:
        "Experiencia en registro de participantes, verificación de bases de datos, acreditación, gestión de información y soporte operativo en eventos corporativos e institucionales.",
    },
    educationHeading: "Educación",
    education: {
      degree: "Ingeniería de Sistemas",
      institution: "Universidad de Cartagena",
    },
    certificationsHeading: "Certificaciones",
    certifications: [
      { title: "Analyze Data with SQL Skill Path", issuer: "Codecademy" },
      { title: "Herramientas Avanzadas de Hoja de Cálculo", issuer: "SENA" },
      { title: "Introducción a la Ciencia de Datos", issuer: "Santander Open Academy" },
      { title: "Google: Inteligencia Artificial y Productividad", issuer: "Santander Open Academy" },
      { title: "Implementación de Herramientas de Inteligencia Artificial para la Optimización de la Productividad", issuer: "SENA" },
      { title: "Variables y Estructuras de Control en Python", issuer: "SENA" },
    ],
  },
};

const About = () => {
  const { language } = useLanguage();
  const t = aboutCopy[language];

  return (
    <Layout showEchelonFooter>
      <section className="container-wide py-16 md:py-24">
        <div className="space-y-16 md:space-y-20">
          {/* About Me + Portrait Slot */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8">
              <h1 className="text-display mb-8 animate-fade-in-up">{t.pageTitle}</h1>

              <div
                className="space-y-6 text-lg md:text-xl leading-relaxed text-muted-foreground animate-fade-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                {t.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div
              className="lg:col-span-4 lg:pt-6 animate-fade-in-up"
              style={{ animationDelay: "0.15s" }}
            >
              <div className="aspect-[4/5] border border-separator bg-secondary/40 flex flex-col items-center justify-center text-center p-8 gap-3">
                <User size={32} className="text-muted-foreground/60" strokeWidth={1.25} />
                <p className="text-label">{t.portraitLabel}</p>
                <p className="text-xs text-muted-foreground max-w-[180px] leading-relaxed">
                  {t.portraitNote}
                </p>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="border-t border-separator pt-12 md:pt-16 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-label mb-8">{t.skillsHeading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {t.skillGroups.map((group) => (
                <div key={group.label} className="space-y-4">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <span key={skill} className="text-sm border border-border px-4 py-2 text-foreground/90">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience & Education */}
          <div className="border-t border-separator pt-12 md:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-label">{t.experienceHeading}</h2>
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  {t.experience.role} — {t.experience.organization}
                </h3>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  {t.experience.summary}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-label">{t.educationHeading}</h2>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  {t.education.degree}
                </h3>
                <p className="text-base md:text-lg text-muted-foreground">
                  {t.education.institution}
                </p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="border-t border-separator pt-12 md:pt-16 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <h2 className="text-label mb-8">{t.certificationsHeading}</h2>
            <ul className="divide-y divide-separator border-t border-b border-separator">
              {t.certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-base md:text-lg text-foreground">{cert.title}</span>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground shrink-0">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
