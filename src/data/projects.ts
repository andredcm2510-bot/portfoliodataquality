import heroDataCleaning from "@/assets/hero-data-cleaning.jpg";

export interface LocalizedText {
  en: string;
  es: string;
}

export interface LocalizedList {
  en: string[];
  es: string[];
}

export interface ProjectResultMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectWorkbookFile {
  url: string;
  filename: string;
}

export interface CaseStudyProject {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  projectType: LocalizedText;
  tools: LocalizedList;
  description: LocalizedText;
  coverImage: string;
  disclaimer: LocalizedText;
  overview: LocalizedText;
  problemStatement: LocalizedText;
  objectives: LocalizedList;
  dataset: LocalizedText;
  methodology: LocalizedList;
  dataCleaningProcess: LocalizedList;
  validationRules: LocalizedList;
  results: ProjectResultMetric[];
  limitations: LocalizedList;
  workbookFile: ProjectWorkbookFile | null;
}

export const projects: CaseStudyProject[] = [
  {
    id: "customer-database-quality-control",
    title: {
      en: "Customer Database Quality Control",
      es: "Control de Calidad de Base de Datos de Clientes",
    },
    category: {
      en: "Data Cleaning & Validation",
      es: "Limpieza y Validación de Datos",
    },
    projectType: {
      en: "Personal Case Study",
      es: "Caso Práctico Personal",
    },
    tools: {
      en: ["Microsoft Excel", "Data Validation", "Data Cleaning"],
      es: ["Microsoft Excel", "Validación de Datos", "Limpieza de Datos"],
    },
    description: {
      en: "A practical data quality case study focused on identifying duplicate records, correcting inconsistent formats, validating information, and documenting data quality issues in a synthetic customer database.",
      es: "Un caso práctico de calidad de datos enfocado en identificar registros duplicados, corregir formatos inconsistentes, validar información y documentar incidencias de calidad en una base de datos sintética de clientes.",
    },
    coverImage: heroDataCleaning,
    disclaimer: {
      en: "Personal practical case study developed using synthetic data for portfolio demonstration. It does not represent a project completed for a real client.",
      es: "Caso práctico personal desarrollado con datos sintéticos con fines demostrativos para este portafolio. No corresponde a un proyecto realizado para un cliente real.",
    },
    overview: {
      en: "This personal case study demonstrates a structured data quality control workflow applied to a synthetic customer database in Microsoft Excel. The exercise covers initial profiling, duplicate detection, format standardization, rule-based validation, and clear documentation of records requiring follow-up.",
      es: "Este caso práctico personal demuestra un flujo estructurado de control de calidad de datos aplicado a una base de datos sintética de clientes en Microsoft Excel. El ejercicio abarca el diagnóstico inicial, la detección de duplicados, la estandarización de formatos, la validación basada en reglas y la documentación clara de los registros que requieren revisión.",
    },
    problemStatement: {
      en: "Uncontrolled customer lists commonly accumulate repeated entries, inconsistent text formatting, missing fields, and invalid contact details. Without systematic quality control, these issues reduce reporting reliability and create operational errors.",
      es: "Las bases de clientes sin control suelen acumular entradas repetidas, formatos de texto inconsistentes, campos incompletos y datos de contacto inválidos. Sin un control de calidad sistemático, estas incidencias reducen la confiabilidad de los reportes y generan errores operativos.",
    },
    objectives: {
      en: [
        "Detect and exclude duplicate customer rows while preserving unique records.",
        "Standardize text, spacing, and field formats across the table.",
        "Apply clear, repeatable validation rules to verify record completeness and consistency.",
        "Classify records that pass quality checks versus those requiring manual review.",
        "Document findings transparently without altering or fabricating source values.",
      ],
      es: [
        "Detectar y excluir filas duplicadas de clientes preservando los registros únicos.",
        "Estandarizar texto, espacios y formatos de campos en toda la tabla.",
        "Aplicar reglas de validación claras y repetibles para verificar integridad y consistencia.",
        "Clasificar los registros que aprueban los controles frente a los que requieren revisión manual.",
        "Documentar los hallazgos de forma transparente sin alterar ni inventar valores de origen.",
      ],
    },
    dataset: {
      en: "A synthetic customer database created specifically for this exercise, containing 110 initial rows representing typical customer attributes (identifiers, names, contact fields, and status records) with intentional formatting inconsistencies, duplicates, and incomplete values.",
      es: "Una base de datos sintética de clientes creada específicamente para este ejercicio, compuesta por 110 filas iniciales con atributos habituales de clientes (identificadores, nombres, campos de contacto y estado) que incluyen inconsistencias de formato, duplicados y valores incompletos intencionales.",
    },
    methodology: {
      en: [
        "Preserve the original raw dataset on a read-only reference tab.",
        "Audit row counts, column structure, and common anomaly patterns.",
        "Execute deduplication and field standardization in a dedicated working sheet.",
        "Evaluate each unique record against explicit validation formulas and status flags.",
        "Summarize quality control outcomes and isolate flagged records for review.",
      ],
      es: [
        "Conservar el conjunto de datos original en una hoja de referencia sin modificar.",
        "Auditar el conteo de filas, la estructura de columnas y los patrones frecuentes de anomalías.",
        "Ejecutar la eliminación de duplicados y la estandarización en una hoja de trabajo dedicada.",
        "Evaluar cada registro único mediante fórmulas explícitas de validación e indicadores de estado.",
        "Resumir los resultados del control de calidad y aislar los registros marcados para revisión.",
      ],
    },
    dataCleaningProcess: {
      en: [
        "Removed leading, trailing, and redundant internal spaces across text fields.",
        "Normalized letter casing and consistent formatting for names and categorical entries.",
        "Identified 10 duplicate rows and excluded them to establish a clean base of 100 unique records.",
        "Flagged missing or malformed values instead of guessing replacements.",
      ],
      es: [
        "Eliminación de espacios iniciales, finales e internos redundantes en los campos de texto.",
        "Normalización de mayúsculas/minúsculas y formatos consistentes para nombres y categorías.",
        "Identificación de 10 filas duplicadas excluidas para consolidar una base de 100 registros únicos.",
        "Marcado de valores faltantes o con formato incorrecto sin suponer ni inventar reemplazos.",
      ],
    },
    validationRules: {
      en: [
        "Uniqueness check: confirm no repeated customer records remain in the active dataset.",
        "Completeness check: verify all required customer fields are populated.",
        "Format consistency check: validate standardized structure for contact and identifier fields.",
        "Review classification: mark any record failing one or more rules as requiring further review.",
      ],
      es: [
        "Regla de unicidad: confirmar que no existan registros repetidos en el conjunto activo.",
        "Regla de completitud: verificar que todos los campos obligatorios contengan información.",
        "Regla de consistencia de formato: validar la estructura estandarizada en campos de contacto e identificación.",
        "Clasificación de revisión: etiquetar cualquier registro que incumpla una o más reglas para revisión adicional.",
      ],
    },
    results: [
      { value: "110", label: { en: "Original records", es: "Registros originales" } },
      { value: "100", label: { en: "Unique records", es: "Registros únicos" } },
      { value: "10", label: { en: "Duplicate rows excluded", es: "Filas duplicadas excluidas" } },
      { value: "70", label: { en: "Records passed validation rules", es: "Registros que aprobaron validación" } },
      { value: "30", label: { en: "Records require further review", es: "Registros que requieren revisión" } },
    ],
    limitations: {
      en: [
        "This is a personal practice exercise built on synthetic data, not a live production database or real client engagement.",
        "The 30 flagged records cannot be auto-corrected without external source verification.",
        "Validation checks were scoped to spreadsheet-level rules in Microsoft Excel rather than an automated database pipeline.",
      ],
      es: [
        "Se trata de un ejercicio práctico personal construido con datos sintéticos, no de una base en producción ni de un proyecto para un cliente real.",
        "Los 30 registros marcados no pueden corregirse automáticamente sin verificación contra una fuente externa.",
        "Las validaciones se acotaron a reglas de hoja de cálculo en Microsoft Excel y no a un flujo automatizado en base de datos.",
      ],
    },
    workbookFile: null,
  },
];
