import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Language } from "@/contexts/LanguageContext";
import { certifications, CertificationItem } from "@/data/certifications";

interface CertificationsSectionProps {
  language: Language;
}

const copy = {
  en: {
    heading: "Certifications",
    description:
      "Continuous learning in data management, programming, information technology, and analytical problem-solving.",
    issuedLabel: "Issued",
    viewCredential: "View Credential",
    enlargeCertificate: "Enlarge certificate",
    viewAll: "View All Certifications",
    showLess: "Show Featured Only",
  },
  es: {
    heading: "Certificaciones",
    description:
      "Formación continua en gestión de datos, programación, tecnologías de la información y resolución analítica de problemas.",
    issuedLabel: "Expedido",
    viewCredential: "Ver Credencial",
    enlargeCertificate: "Ampliar certificado",
    viewAll: "Ver Todas las Certificaciones",
    showLess: "Mostrar Solo Destacadas",
  },
};

export function CertificationsSection({ language }: CertificationsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const t = copy[language];

  const featured = certifications.filter((c) => c.featured);
  const additional = certifications.filter((c) => !c.featured);
  const visibleCertifications = showAll ? [...featured, ...additional] : featured;

  return (
    <div className="border-t border-separator pt-12 md:pt-16 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
      <div className="max-w-2xl space-y-3 mb-10">
        <h2 className="text-label">{t.heading}</h2>
        <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
          {t.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleCertifications.map((cert) => (
          <article
            key={cert.id}
            className="border border-separator p-6 flex flex-col justify-between gap-6 transition-colors duration-300 hover:border-foreground/50"
          >
            <div className="space-y-4">
              {cert.certificateImage && (
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="group relative block w-full border border-separator bg-secondary/30 overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`${t.enlargeCertificate}: ${cert.title[language]}`}
                >
                  <img
                    src={cert.certificateImage}
                    alt={cert.title[language]}
                    className="w-full h-auto object-contain block"
                  />
                  <span className="absolute bottom-2 right-2 p-1.5 bg-background/85 text-foreground opacity-80 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={14} />
                  </span>
                </button>
              )}

              <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                {cert.category[language]}
              </p>

              <div className="space-y-2">
                <h3 className="font-display text-xl font-semibold text-foreground leading-snug">
                  {cert.title[language]}
                </h3>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  {cert.institution[language]}
                </p>
                {cert.detail && (
                  <p className="text-xs text-muted-foreground">{cert.detail[language]}</p>
                )}
              </div>
            </div>

            {(cert.issued || cert.duration || cert.credentialUrl) && (
              <div className="space-y-4 pt-4 border-t border-separator">
                {(cert.issued || cert.duration) && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    {cert.issued && (
                      <span>
                        {t.issuedLabel}: {cert.issued[language]}
                      </span>
                    )}
                    {cert.duration && <span>{cert.duration[language]}</span>}
                  </div>
                )}

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest px-4 py-2.5 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                  >
                    <span>{t.viewCredential}</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      {additional.length > 0 && (
        <div className="mt-10">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest px-6 py-3.5 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            <span>{showAll ? t.showLess : `${t.viewAll} (${certifications.length})`}</span>
            {showAll ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>
      )}

      <Dialog open={selectedCert !== null} onOpenChange={(open) => !open && setSelectedCert(null)}>
        <DialogContent className="max-w-4xl w-[95vw] p-6 bg-background border-separator">
          {selectedCert && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-xl text-foreground">
                  {selectedCert.title[language]}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {selectedCert.institution[language]}
                  {selectedCert.issued ? ` · ${selectedCert.issued[language]}` : ""}
                </DialogDescription>
              </DialogHeader>
              {selectedCert.certificateImage && (
                <div className="mt-4 flex items-center justify-center bg-secondary/20 border border-separator p-2">
                  <img
                    src={selectedCert.certificateImage}
                    alt={selectedCert.title[language]}
                    className="max-h-[75vh] w-auto max-w-full object-contain"
                  />
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}