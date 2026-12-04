import { Database, Download, FileCode2, FileSpreadsheet, FileText } from "lucide-react";
import { Language } from "@/contexts/LanguageContext";
import { ProjectDeliverable } from "@/data/projects";

interface ProjectFilesCardProps {
  deliverables: ProjectDeliverable[];
  language: Language;
}

const copy = {
  en: {
    download: "Download",
    pending: "Pending upload",
  },
  es: {
    download: "Descargar",
    pending: "Pendiente de carga",
  },
};

function DeliverableIcon({ type }: { type: ProjectDeliverable["fileType"] }) {
  if (type === "xlsx" || type === "csv") return <FileSpreadsheet size={20} className="text-foreground shrink-0 mt-0.5" />;
  if (type === "sql" || type === "py" || type === "json") return <FileCode2 size={20} className="text-foreground shrink-0 mt-0.5" />;
  if (type === "sqlite") return <Database size={20} className="text-foreground shrink-0 mt-0.5" />;
  return <FileText size={20} className="text-foreground shrink-0 mt-0.5" />;
}

export function ProjectFilesCard({ deliverables, language }: ProjectFilesCardProps) {
  const t = copy[language];

  return (
    <div className="space-y-3">
      {deliverables.map((file) => (
        <div
          key={file.filename}
          className="border border-separator p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5 min-w-0">
            <DeliverableIcon type={file.fileType} />
            <div className="space-y-1 min-w-0">
              <p className="font-display text-base md:text-lg font-semibold text-foreground break-all">
                {file.label[language]}
              </p>
              <p className="text-xs font-mono text-muted-foreground">{file.filename}</p>
              <p className="text-sm text-muted-foreground">{file.description[language]}</p>
            </div>
          </div>

          {file.url ? (
            <a
              href={file.url}
              download={file.filename}
              className="min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-sans uppercase tracking-widest bg-foreground text-background hover:opacity-85 transition-opacity shrink-0"
            >
              <Download size={15} />
              <span>{t.download}</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-sans uppercase tracking-widest border border-separator text-muted-foreground opacity-60 cursor-not-allowed shrink-0"
            >
              <Download size={15} />
              <span>{t.pending}</span>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}