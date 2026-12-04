import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

interface FooterProps {
  variant?: "default" | "echelon";
}

const footerCopy = {
  en: {
    locationTitle: "Location",
    locationValue: "Cartagena, Colombia",
    navigationTitle: "Navigation",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    contactTitle: "Contact",
    upworkProfile: "Upwork Profile",
    legalTitle: "Legal",
    copyright: "© 2026 Howard Cardozo",
    rights: "All Rights Reserved",
    subtitle: "Data Quality & Management",
  },
  es: {
    locationTitle: "Ubicación",
    locationValue: "Cartagena, Colombia",
    navigationTitle: "Navegación",
    projects: "Proyectos",
    about: "Acerca de",
    contact: "Contacto",
    contactTitle: "Contacto",
    upworkProfile: "Perfil de Upwork",
    legalTitle: "Legal",
    copyright: "© 2026 Howard Cardozo",
    rights: "Todos los derechos reservados",
    subtitle: "Calidad y Gestión de Datos",
  },
};

export function Footer({ variant = "default" }: FooterProps) {
  const { language } = useLanguage();
  const t = footerCopy[language];

  if (variant === "echelon") {
    return (
      <footer className="border-t border-separator mt-auto">
        {/* Main Footer Content */}
        <div className="container-wide py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {/* Location */}
            <div className="space-y-3">
              <p className="text-label">{t.locationTitle}</p>
              <div className="text-sm text-foreground space-y-1">
                <p>{t.locationValue}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="space-y-3">
              <p className="text-label">{t.navigationTitle}</p>
              <div className="text-sm space-y-1">
                <Link to="/work" className="block text-foreground hover:text-accent transition-colors">{t.projects}</Link>
                <Link to="/about" className="block text-foreground hover:text-accent transition-colors">{t.about}</Link>
                <Link to="/contact" className="block text-foreground hover:text-accent transition-colors">{t.contact}</Link>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-3">
              <p className="text-label">{t.contactTitle}</p>
              <div className="text-sm text-foreground space-y-1">
                <a href="mailto:howarddcm2310@gmail.com" className="block hover:text-accent transition-colors break-all">
                  howarddcm2310@gmail.com
                </a>
                <a
                  href="https://www.upwork.com/freelancers/~0113b3483eca952f08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-accent transition-colors"
                >
                  {t.upworkProfile}
                </a>
              </div>
            </div>

            {/* Copyright */}
            <div className="space-y-3">
              <p className="text-label">{t.legalTitle}</p>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>{t.copyright}</p>
                <p>{t.rights}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Large Scrolling Text */}
        <div className="border-t border-separator overflow-hidden py-6 md:py-8">
          <div className="flex whitespace-nowrap animate-marquee">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="font-display text-6xl md:text-8xl lg:text-[10rem] font-bold text-foreground mx-12"
              >
                HOWARD CARDOZO
              </span>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  // Default footer
  return (
    <footer className="border-t border-separator">
      <div className="container-wide py-12 md:py-16">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Left */}
          <div className="space-y-4">
            <p className="font-display text-xl font-semibold">Howard Cardozo</p>
            <p className="text-muted-foreground text-sm">
              {t.subtitle}
            </p>
          </div>

          {/* Center */}
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link to="/work" className="hover-highlight">{t.projects}</Link>
            <Link to="/about" className="hover-highlight">{t.about}</Link>
            <Link to="/contact" className="hover-highlight">{t.contact}</Link>
          </div>

          {/* Right */}
          <div className="text-sm text-muted-foreground">
            <p>{t.copyright}</p>
            <p className="mt-1">{t.locationValue}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
