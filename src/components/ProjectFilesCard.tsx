import { Download, FileSpreadsheet } from "lucide-react";
import { Language } from "@/contexts/LanguageContext";
import { ProjectWorkbookFile } from "@/data/projects";

interface ProjectFilesCardProps {
  workbookFile: ProjectWorkbookFile | null;
  language: Language;
}

const copy = {
  en: {
    button: "Download Excel Workbook",
    pendingTitle: "Excel Workbook (.xlsx)",
    pendingNote: "This button will be enabled once the Excel workbook file is uploaded.",
    readyNote: "Includes raw synthetic records, cleaning workflow, validation checks, and summary.",
  },
  es: {
    button: "Descargar Libro de Excel",
    pendingTitle: "Libro de Excel (.xlsx)",
    pendingNote: "Este botón se habilitará únicamente cuando se haya cargado el archivo de Excel correspondiente.",
    readyNote: "Incluye registros sintéticos originales, flujo de limpieza, validaciones y resumen.",
  },
};

export function ProjectFilesCard({ workbookFile, language }: ProjectFilesCardProps) {
  const t = copy[language];

  return (
    <div className="border border-separator p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div className="flex items-start gap-4">
        <FileSpreadsheet size={24} className="text-foreground shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-display text-lg font-semibold text-foreground">
            {workbookFile ? workbookFile.filename : t.pendingTitle}
          </p>
          <p className="text-sm text-muted-foreground">
            {workbookFile ? t.readyNote : t.pendingNote}
          </p>
        </div>
      </div>

      {workbookFile ? (
        <a
          href={workbookFile.url}
          download={workbookFile.filename}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-sans uppercase tracking-widest bg-foreground text-background hover:opacity-85 transition-opacity shrink-0"
        >
          <Download size={16} />
          <span>{t.button}</span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-sans uppercase tracking-widest border border-separator text-muted-foreground opacity-50 cursor-not-allowed shrink-0"
        >
          <Download size={16} />
          <span>{t.button}</span>
        </button>
      )}
    </div>
  );
}