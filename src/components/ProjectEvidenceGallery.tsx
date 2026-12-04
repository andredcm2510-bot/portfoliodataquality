import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Language } from "@/contexts/LanguageContext";
import { ProjectEvidenceItem } from "@/data/projects";

interface ProjectEvidenceGalleryProps {
  items: ProjectEvidenceItem[];
  language: Language;
}

const copy = {
  en: {
    openLightbox: "Enlarge screenshot",
    previous: "Previous image",
    next: "Next image",
    close: "Close fullscreen viewer",
    hint: "Select any technical capture to inspect full resolution. Use arrow keys to navigate.",
  },
  es: {
    openLightbox: "Ampliar captura",
    previous: "Imagen anterior",
    next: "Imagen siguiente",
    close: "Cerrar visor a pantalla completa",
    hint: "Selecciona cualquier captura técnica para inspeccionarla en resolución completa. Usa las flechas del teclado para navegar.",
  },
};

export function ProjectEvidenceGallery({ items, language }: ProjectEvidenceGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const t = copy[language];

  const isOpen = activeIndex !== null;
  const current = activeIndex !== null ? items[activeIndex] : undefined;

  const showPrevious = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, items.length]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">{t.hint}</p>

      <div className="space-y-8">
        {items.map((item, idx) => (
          <figure key={item.id} className="border border-separator bg-secondary/30">
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${t.openLightbox}: ${item.caption[language]}`}
              className="group relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="w-full bg-background p-2 sm:p-3 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt[language]}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
              <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-sans uppercase tracking-widest bg-background/90 text-foreground border border-separator opacity-90 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={12} aria-hidden="true" />
                <span className="hidden sm:inline">{t.openLightbox}</span>
              </span>
            </button>
            <figcaption className="flex items-center justify-between gap-4 border-t border-separator px-4 py-3 text-xs sm:text-sm text-foreground">
              <span>{item.caption[language]}</span>
              <span className="text-label shrink-0">
                {String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <Dialog open={isOpen} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <DialogContent className="max-w-[96vw] w-full max-h-[94dvh] p-4 sm:p-6 bg-background border-separator flex flex-col gap-4 [&>button:last-child]:hidden">
          {current && activeIndex !== null && (
            <>
              <div className="flex items-start justify-between gap-4 border-b border-separator pb-3">
                <div className="space-y-1 min-w-0">
                  <DialogTitle className="font-display text-base sm:text-lg font-semibold text-foreground">
                    {current.caption[language]}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} — {current.alt[language]}
                  </DialogDescription>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label={t.close}
                  className="min-h-11 min-w-11 inline-flex items-center justify-center border border-separator text-foreground hover:bg-secondary transition-colors shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 min-h-0 flex items-center justify-center bg-secondary/20 p-2 overflow-auto">
                <img
                  src={current.src}
                  alt={current.alt[language]}
                  width={current.width}
                  height={current.height}
                  className="max-w-full max-h-[70dvh] w-auto h-auto object-contain"
                />
              </div>

              {items.length > 1 && (
                <div className="flex items-center justify-between gap-4 border-t border-separator pt-3">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label={t.previous}
                    className="min-h-11 px-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest border border-separator text-foreground hover:bg-secondary transition-colors"
                  >
                    <ChevronLeft size={16} />
                    <span>{t.previous}</span>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={t.next}
                    className="min-h-11 px-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest border border-separator text-foreground hover:bg-secondary transition-colors"
                  >
                    <span>{t.next}</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}