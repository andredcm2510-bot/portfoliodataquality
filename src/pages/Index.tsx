import { useState, useRef } from "react";
import { Layout } from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import heroDataCleaning from "@/assets/hero-data-cleaning.jpg";
import heroDataValidation from "@/assets/hero-data-validation.jpg";
import heroSpreadsheetManagement from "@/assets/hero-spreadsheet-management.jpg";
import heroSqlDatabases from "@/assets/hero-sql-databases.jpg";
import heroDataDashboards from "@/assets/hero-data-dashboards.jpg";
import heroDuplicateDetection from "@/assets/hero-duplicate-detection.jpg";
import heroPythonProgramming from "@/assets/hero-python-programming.jpg";
import heroDataVisualization from "@/assets/hero-data-visualization.jpg";

const heroGridImages = [
  { src: heroDataCleaning, alt: "Conceptual visual of data cleaning and standardization" },
  { src: heroDataValidation, alt: "Conceptual visual of data validation" },
  { src: heroSpreadsheetManagement, alt: "Conceptual visual of spreadsheet management" },
  { src: heroSqlDatabases, alt: "Conceptual visual of SQL databases" },
  { src: heroDataDashboards, alt: "Conceptual visual of data quality dashboards" },
  { src: heroDuplicateDetection, alt: "Conceptual visual of duplicate detection" },
  { src: heroPythonProgramming, alt: "Conceptual visual of Python programming" },
  { src: heroDataVisualization, alt: "Conceptual visual of data visualization" },
];

const heroBio = {
  en: {
    role: "Data Quality Assistant & Systems Engineering Student.",
    summary:
      "I help businesses transform inconsistent and disorganized data into clean, structured, and reliable information through data cleaning, validation, and quality control.",
  },
  es: {
    role: "Asistente de Calidad de Datos y estudiante de Ingeniería de Sistemas.",
    summary:
      "Ayudo a empresas a transformar datos inconsistentes y desorganizados en información limpia, estructurada y confiable mediante procesos de limpieza, validación y control de calidad.",
  },
};

const Index = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const bio = heroBio[language];

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate offset from center (normalized to -1 to 1)
    const x = (e.clientX - rect.left - centerX) / centerX;
    const y = (e.clientY - rect.top - centerY) / centerY;
    
    setMousePosition({ x, y });
  };

  return (
    <Layout hideFooter noPadding>
      <section 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative h-screen overflow-hidden"
      >
        {/* Image Grid Background with Parallax - 4 columns x 2 rows */}
        <div 
          className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${-mousePosition.x * 40}px, ${-mousePosition.y * 40}px)`,
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 p-12 md:p-16 w-full max-w-7xl">
            {heroGridImages.map((image, index) => (
              <div 
                key={index}
                className="aspect-[3/4] overflow-hidden"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover opacity-60"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-background/30" />

        {/* Centered Title - Overlaid */}
        <div className="absolute inset-0 flex items-center justify-center z-10 px-6">
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-bold tracking-tight text-foreground text-center leading-[0.95] max-w-full break-words">
            Howard Cardozo
          </h1>
        </div>

        {/* Bio - Bottom Left */}
        <div className="absolute bottom-8 md:bottom-12 left-6 right-6 sm:right-auto md:left-12 z-10 max-w-md space-y-2">
          <p className="text-sm md:text-base font-sans font-medium text-foreground leading-relaxed">
            {bio.role}
          </p>
          <p className="text-sm md:text-base font-sans text-foreground/80 leading-relaxed">
            {bio.summary}
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
