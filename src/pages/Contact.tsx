import { Layout } from "@/components/Layout";
import { Mail, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import heroDataDashboards from "@/assets/hero-data-dashboards.jpg";

const contactCopy = {
  en: {
    headingLine1: "Let's work",
    headingLine2: "together.",
    description:
      "Need support with data cleaning, validation, or information management? Let’s talk about how I can help improve the quality of your data.",
    upworkLabel: "Hire me on Upwork",
    locationLabel: "Based in",
    locationValue: "Cartagena, Colombia",
    imageAlt: "Conceptual visual of data quality dashboards and information management",
  },
  es: {
    headingLine1: "Trabajemos",
    headingLine2: "juntos.",
    description:
      "¿Necesitas apoyo en limpieza, validación o gestión de datos? Hablemos sobre cómo puedo ayudarte a mejorar la calidad de tu información.",
    upworkLabel: "Contrátame en Upwork",
    locationLabel: "Ubicación",
    locationValue: "Cartagena, Colombia",
    imageAlt: "Composición conceptual de tableros de calidad de datos y gestión de información",
  },
};

const Contact = () => {
  const { language } = useLanguage();
  const t = contactCopy[language];

  return (
    <Layout showEchelonFooter>
      <section className="container-wide py-16 md:py-24 min-h-[calc(100vh-200px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-12">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[0.95] mb-6 animate-fade-in-up">
                {t.headingLine1}<br />{t.headingLine2}
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                {t.description}
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <a
                href="mailto:howarddcm2310@gmail.com"
                className="flex items-center gap-4 text-lg hover-highlight group"
              >
                <Mail size={20} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span>howarddcm2310@gmail.com</span>
              </a>

              <a
                href="https://www.upwork.com/freelancers/~0113b3483eca952f08"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-lg hover-highlight group"
              >
                <ArrowUpRight size={20} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span>{t.upworkLabel}</span>
              </a>
            </div>

            {/* Location */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <p className="text-label mb-2">{t.locationLabel}</p>
              <p className="text-lg">{t.locationValue}</p>
            </div>
          </div>

          {/* Image */}
          <div className="hidden lg:block">
            <div className="aspect-[4/5] bg-secondary overflow-hidden">
              <img
                src={heroDataDashboards}
                alt={t.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
