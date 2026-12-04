import { deliverableAssets, evidenceAssets } from "./projectAssets";
import { pythonCodeExamples, sqlCodeExamples } from "./projectCodeExamples";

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

export interface ProjectEvidenceItem {
  id: string;
  src: string;
  width: number;
  height: number;
  caption: LocalizedText;
  alt: LocalizedText;
}

export interface ProjectCodeExample {
  title: LocalizedText;
  language: string;
  description: LocalizedText;
  code: string;
}

export interface ProjectDeliverable {
  filename: string;
  label: LocalizedText;
  description: LocalizedText;
  url: string | null;
  fileType: "xlsx" | "sql" | "py" | "sqlite" | "csv" | "json" | "txt";
}

export interface CaseStudyProject {
  number: string;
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
  codeExamples?: ProjectCodeExample[];
  results: ProjectResultMetric[];
  resultsNote?: LocalizedText;
  limitations: LocalizedList;
  evidenceGallery: ProjectEvidenceItem[];
  deliverables: ProjectDeliverable[];
}

export const projects: CaseStudyProject[] = [
  {
    number: "01",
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
    coverImage: evidenceAssets.excelQualitySummary.url,
    disclaimer: {
      en: "Personal technical case study developed using synthetic customer data for portfolio demonstration. All screenshots are rendered directly from the actual Excel workbook. Passing validation rules indicates format and rule compliance, not verified factual accuracy.",
      es: "Caso práctico técnico personal desarrollado con datos sintéticos de clientes con fines demostrativos para este portafolio. Todas las capturas provienen directamente del libro de Excel real. Aprobar las reglas de validación indica cumplimiento de formato y reglas, no exactitud factual verificada.",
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
        "Validation rule compliance confirms structural and format rules only; it does not verify real-world factual accuracy of customer records.",
        "The 30 flagged records cannot be auto-corrected without external source verification.",
        "Validation checks were scoped to spreadsheet-level rules in Microsoft Excel rather than an automated database pipeline.",
      ],
      es: [
        "Se trata de un ejercicio práctico personal construido con datos sintéticos, no de una base en producción ni de un proyecto para un cliente real.",
        "El cumplimiento de las reglas de validación confirma únicamente reglas estructurales y de formato; no verifica la exactitud factual real de los registros.",
        "Los 30 registros marcados no pueden corregirse automáticamente sin verificación contra una fuente externa.",
        "Las validaciones se acotaron a reglas de hoja de cálculo en Microsoft Excel y no a un flujo automatizado en base de datos.",
      ],
    },
    evidenceGallery: [
      {
        id: "01-raw-data",
        src: evidenceAssets.excelRawData.url,
        width: evidenceAssets.excelRawData.width,
        height: evidenceAssets.excelRawData.height,
        caption: { en: "Original dataset", es: "Conjunto de datos original" },
        alt: {
          en: "Excel worksheet showing the raw synthetic customer dataset prior to cleaning",
          es: "Hoja de Excel con el conjunto original de registros sintéticos de clientes antes de la limpieza",
        },
      },
      {
        id: "01-quality-checks",
        src: evidenceAssets.excelQualityChecks.url,
        width: evidenceAssets.excelQualityChecks.width,
        height: evidenceAssets.excelQualityChecks.height,
        caption: { en: "Data cleaning and normalization", es: "Limpieza y normalización de datos" },
        alt: {
          en: "Excel worksheet displaying text trimming, casing normalization, and quality checks",
          es: "Hoja de Excel que muestra limpieza de espacios, normalización de formato y controles de calidad",
        },
      },
      {
        id: "01-validation-flags",
        src: evidenceAssets.excelValidationFlags.url,
        width: evidenceAssets.excelValidationFlags.width,
        height: evidenceAssets.excelValidationFlags.height,
        caption: { en: "Validation rules", es: "Reglas de validación" },
        alt: {
          en: "Excel validation flags identifying missing fields, invalid emails, phone issues, status issues, and duplicates",
          es: "Indicadores de validación en Excel para campos faltantes, correos inválidos, teléfonos, estados y duplicados",
        },
      },
      {
        id: "01-cleaned-records",
        src: evidenceAssets.excelCleanedRecords.url,
        width: evidenceAssets.excelCleanedRecords.width,
        height: evidenceAssets.excelCleanedRecords.height,
        caption: { en: "Cleaned customer records", es: "Registros de clientes depurados" },
        alt: {
          en: "Excel worksheet showing standardized and deduplicated customer records",
          es: "Hoja de Excel con los registros de clientes estandarizados y sin duplicados",
        },
      },
      {
        id: "01-quality-summary",
        src: evidenceAssets.excelQualitySummary.url,
        width: evidenceAssets.excelQualitySummary.width,
        height: evidenceAssets.excelQualitySummary.height,
        caption: { en: "Quality assessment dashboard", es: "Panel de evaluación de calidad" },
        alt: {
          en: "Excel quality summary dashboard displaying totals for 110 original records, 100 retained, 10 duplicates, 70 passed, and 30 requiring review",
          es: "Panel resumen de calidad en Excel con totales de 110 registros originales, 100 retenidos, 10 duplicados, 70 aprobados y 30 en revisión",
        },
      },
    ],
    deliverables: [
      {
        filename: "Data_Quality_Customer_Records.xlsx",
        label: { en: "Excel Quality Control Workbook", es: "Libro de Excel de Control de Calidad" },
        description: {
          en: "Complete workbook containing raw synthetic records, normalization checks, validation flags, cleaned output, and quality summary.",
          es: "Libro completo con registros sintéticos originales, controles de normalización, indicadores de validación, registros depurados y resumen de calidad.",
        },
        url: deliverableAssets.excelWorkbook,
        fileType: "xlsx",
      },
    ],
  },
  {
    number: "02",
    id: "sql-data-quality-audit",
    title: {
      en: "SQL Data Quality Audit",
      es: "Auditoría de calidad de datos con SQL",
    },
    category: {
      en: "SQL Auditing & Data Validation",
      es: "Auditoría SQL y Validación de Datos",
    },
    projectType: {
      en: "Personal Case Study",
      es: "Caso Práctico Personal",
    },
    tools: {
      en: ["SQL", "SQLite", "Database Management", "Data Validation"],
      es: ["SQL", "SQLite", "Gestión de Bases de Datos", "Validación de Datos"],
    },
    description: {
      en: "A practical case study focused on auditing 110 synthetic customer records using SQL queries, database views, conditional expressions, and window functions to identify duplicates, missing information, and invalid data formats.",
      es: "Un caso práctico enfocado en auditar 110 registros sintéticos de clientes mediante consultas SQL, vistas de base de datos, expresiones condicionales y funciones de ventana para identificar duplicados, información faltante y formatos inválidos.",
    },
    coverImage: evidenceAssets.sqlDisposition.url,
    disclaimer: {
      en: "Personal technical case study built on synthetic customer data. All visuals and deliverables come from executed SQLite queries and exported audit tables. Rule compliance reflects validation criteria only and does not represent verified factual accuracy.",
      es: "Caso práctico técnico personal construido con datos sintéticos de clientes. Todas las capturas y entregables provienen de consultas SQLite ejecutadas y tablas de auditoría exportadas. El cumplimiento de reglas refleja únicamente criterios de validación y no exactitud factual verificada.",
    },
    overview: {
      en: "This case study translates the customer data quality audit into a reproducible SQLite database workflow. Raw records remain untouched in a staging table while SQL views normalize text fields, rank repeated customer IDs with window functions, flag rule violations, and export auditable CSV and JSON summaries.",
      es: "Este caso práctico traslada la auditoría de calidad de datos de clientes a un flujo reproducible en SQLite. Los registros originales permanecen intactos en una tabla base mientras las vistas SQL normalizan campos de texto, ordenan identificadores repetidos con funciones de ventana, marcan incumplimientos y exportan reportes auditables en CSV y JSON.",
    },
    problemStatement: {
      en: "Manual spreadsheet checks become difficult to trace and repeat as customer datasets grow. Without declarative database rules and separated audit views, teams risk mutating source data or applying inconsistent criteria across duplicate detection and exception reporting.",
      es: "Las revisiones manuales en hojas de cálculo se vuelven difíciles de rastrear y repetir cuando crecen los conjuntos de datos. Sin reglas declarativas en base de datos ni vistas de auditoría separadas, existe el riesgo de alterar los datos originales o aplicar criterios inconsistentes en duplicados y excepciones.",
    },
    objectives: {
      en: [
        "Load 110 synthetic customer records into SQLite while keeping raw source rows unmodified.",
        "Standardize text casing, whitespace, emails, and phone strings through a dedicated SQL view.",
        "Detect duplicate customer IDs deterministically using ROW_NUMBER() partitioned by customer_id.",
        "Classify every record into Passed checks, Needs review, or Excluded duplicate using explicit CASE rules.",
        "Export reproducible evidence files (SQLite database, CSV extracts, and JSON summary).",
      ],
      es: [
        "Cargar 110 registros sintéticos de clientes en SQLite conservando las filas originales sin modificar.",
        "Estandarizar mayúsculas, espacios, correos y teléfonos mediante una vista SQL dedicada.",
        "Detectar identificadores duplicados de forma determinística usando ROW_NUMBER() particionado por customer_id.",
        "Clasificar cada registro en Passed checks, Needs review o Excluded duplicate mediante reglas CASE explícitas.",
        "Exportar evidencias reproducibles (base SQLite, extractos CSV y resumen JSON).",
      ],
    },
    dataset: {
      en: "The same 110 synthetic customer rows used in Project 01, loaded into raw_customers (source_row, customer_id, customer_name, email, phone, city, account_status) with intentional duplicates, missing fields, and formatting anomalies.",
      es: "Las mismas 110 filas sintéticas de clientes del Proyecto 01, cargadas en raw_customers (source_row, customer_id, customer_name, email, phone, city, account_status) con duplicados, campos faltantes y anomalías de formato intencionales.",
    },
    methodology: {
      en: [
        "Create raw_customers in SQLite and load the 110 synthetic source rows via run_audit.py.",
        "Define normalized_customers view to trim whitespace, lowercase emails, strip phone hyphens, and standardize casing.",
        "Build audit_results view with ROW_NUMBER() over customer_id ordered by source_row to preserve the first occurrence.",
        "Evaluate missing fields, email syntax, 10-digit numeric phones, and allowed account statuses with binary flags.",
        "Query and export audit_all.csv, cleaned_records.csv, duplicates.csv, exceptions.csv, and summary.json.",
      ],
      es: [
        "Crear la tabla raw_customers en SQLite y cargar los 110 registros sintéticos mediante run_audit.py.",
        "Definir la vista normalized_customers para eliminar espacios, pasar correos a minúsculas, quitar guiones en teléfonos y unificar mayúsculas.",
        "Construir la vista audit_results con ROW_NUMBER() sobre customer_id ordenado por source_row para conservar la primera ocurrencia.",
        "Evaluar campos faltantes, sintaxis de correo, teléfonos numéricos de 10 dígitos y estados permitidos mediante indicadores binarios.",
        "Consultar y exportar audit_all.csv, cleaned_records.csv, duplicates.csv, exceptions.csv y summary.json.",
      ],
    },
    dataCleaningProcess: {
      en: [
        "Trimmed leading and trailing whitespace across all text columns inside normalized_customers.",
        "Normalized email addresses to lowercase and removed hyphens from phone numbers before validation.",
        "Standardized one- and two-word names, cities, and account statuses while preserving NULL values.",
        "Excluded 10 duplicate rows (occurrence > 1) without deleting or altering the underlying raw_customers table.",
      ],
      es: [
        "Eliminación de espacios iniciales y finales en todas las columnas de texto dentro de normalized_customers.",
        "Normalización de correos electrónicos a minúsculas y eliminación de guiones en teléfonos antes de validar.",
        "Estandarización de nombres, ciudades y estados de cuenta preservando los valores nulos.",
        "Exclusión de 10 filas duplicadas (occurrence > 1) sin borrar ni alterar la tabla original raw_customers.",
      ],
    },
    validationRules: {
      en: [
        "Completeness: flag rows where any required field is NULL or empty (14 rows flagged across source records).",
        "Email format: require a single '@', valid domain dot placement, and no internal spaces (6 invalid emails).",
        "Phone format: require exactly 10 numeric digits after hyphen removal and positive integer value (5 invalid phones).",
        "Account status: allow only Active, Inactive, or Pending (5 invalid statuses).",
        "Disposition: Excluded duplicate if duplicate_row = 1; Needs review if any issue flag > 0; otherwise Passed checks.",
      ],
      es: [
        "Completitud: marcar filas con algún campo obligatorio nulo o vacío (14 filas con campos faltantes).",
        "Formato de correo: exigir un único '@', punto válido en el dominio y sin espacios internos (6 correos inválidos).",
        "Formato de teléfono: exigir exactamente 10 dígitos numéricos tras quitar guiones y valor positivo (5 teléfonos inválidos).",
        "Estado de cuenta: permitir únicamente Active, Inactive o Pending (5 estados inválidos).",
        "Clasificación: Excluded duplicate si duplicate_row = 1; Needs review si algún indicador > 0; de lo contrario Passed checks.",
      ],
    },
    codeExamples: sqlCodeExamples,
    results: [
      { value: "110", label: { en: "Source records", es: "Registros de origen" } },
      { value: "10", label: { en: "Duplicate rows excluded", es: "Filas duplicadas excluidas" } },
      { value: "100", label: { en: "Retained records", es: "Registros retenidos" } },
      { value: "70", label: { en: "Records passed validation rules", es: "Registros que aprobaron validación" } },
      { value: "30", label: { en: "Records require further review", es: "Registros que requieren revisión" } },
    ],
    resultsNote: {
      en: "Verified issue breakdown from summary.json: 14 rows with missing fields, 6 invalid emails, 5 invalid phones, and 5 invalid statuses.",
      es: "Desglose verificado en summary.json: 14 filas con campos faltantes, 6 correos inválidos, 5 teléfonos inválidos y 5 estados inválidos.",
    },
    limitations: {
      en: [
        "Personal technical case study executed on synthetic data; it does not represent a client engagement or production database.",
        "Passing SQL validation rules confirms syntax and rule compliance only — not verified factual accuracy of customer identities or contact details.",
        "Title-case SQL expressions in normalized_customers are tailored to one- and two-word sample names and cities.",
        "Records marked Needs review (30) require human verification against an authoritative source before remediation.",
      ],
      es: [
        "Caso práctico técnico personal ejecutado con datos sintéticos; no representa un proyecto de cliente ni una base en producción.",
        "Aprobar las reglas de validación SQL confirma únicamente sintaxis y cumplimiento de reglas, no exactitud factual verificada de identidades o datos de contacto.",
        "Las expresiones SQL de capitalización en normalized_customers están diseñadas para nombres y ciudades de una o dos palabras del conjunto de muestra.",
        "Los 30 registros marcados como Needs review requieren verificación manual contra una fuente autorizada antes de corregirse.",
      ],
    },
    evidenceGallery: [
      {
        id: "02-sql-duplicates",
        src: evidenceAssets.sqlDuplicates.url,
        width: evidenceAssets.sqlDuplicates.width,
        height: evidenceAssets.sqlDuplicates.height,
        caption: { en: "Duplicate detection using SQL", es: "Detección de duplicados con SQL" },
        alt: {
          en: "SQL query output detecting repeated customer IDs and duplicate occurrences in SQLite",
          es: "Resultado de consulta SQL detectando identificadores repetidos y ocurrencias duplicadas en SQLite",
        },
      },
      {
        id: "02-sql-disposition",
        src: evidenceAssets.sqlDisposition.url,
        width: evidenceAssets.sqlDisposition.width,
        height: evidenceAssets.sqlDisposition.height,
        caption: { en: "Audit classification", es: "Clasificación de auditoría" },
        alt: {
          en: "SQL audit classification summary showing 110 source records, 10 duplicates, 100 retained, 70 passed, and 30 needing review",
          es: "Resumen de clasificación SQL con 110 registros de origen, 10 duplicados, 100 retenidos, 70 aprobados y 30 para revisión",
        },
      },
      {
        id: "02-sql-exceptions",
        src: evidenceAssets.sqlExceptions.url,
        width: evidenceAssets.sqlExceptions.width,
        height: evidenceAssets.sqlExceptions.height,
        caption: { en: "Exception management", es: "Gestión de excepciones" },
        alt: {
          en: "SQL exception report listing records flagged as Needs review with specific quality issue flags",
          es: "Reporte de excepciones SQL con los registros marcados como Needs review y sus indicadores de calidad",
        },
      },
    ],
    deliverables: [
      {
        filename: "audit.sql",
        label: { en: "SQL Audit Script", es: "Script de Auditoría SQL" },
        description: {
          en: "SQLite views, window-function deduplication, validation rules, and summary queries.",
          es: "Vistas SQLite, deduplicación con funciones de ventana, reglas de validación y consultas de resumen.",
        },
        url: deliverableAssets.auditSql,
        fileType: "sql",
      },
      {
        filename: "run_audit.py",
        label: { en: "SQLite Audit Runner", es: "Ejecutor de Auditoría SQLite" },
        description: {
          en: "Reproducible Python script that loads the CSV into SQLite, executes audit.sql, and exports results.",
          es: "Script reproducible en Python que carga el CSV en SQLite, ejecuta audit.sql y exporta los resultados.",
        },
        url: deliverableAssets.runAuditPy,
        fileType: "py",
      },
      {
        filename: "customer_audit.sqlite",
        label: { en: "SQLite Audit Database", es: "Base de Datos SQLite de Auditoría" },
        description: {
          en: "Generated SQLite database containing raw_customers, normalized_customers, and audit_results.",
          es: "Base de datos SQLite generada con raw_customers, normalized_customers y audit_results.",
        },
        url: deliverableAssets.customerAuditSqlite,
        fileType: "sqlite",
      },
      {
        filename: "summary.json",
        label: { en: "Audit Summary (JSON)", es: "Resumen de Auditoría (JSON)" },
        description: {
          en: "Structured JSON totals exported directly from the SQLite audit_results view.",
          es: "Totales estructurados en JSON exportados directamente desde la vista audit_results de SQLite.",
        },
        url: deliverableAssets.summaryJson,
        fileType: "json",
      },
      {
        filename: "audit_all.csv",
        label: { en: "Complete Audit Table (CSV)", es: "Tabla Completa de Auditoría (CSV)" },
        description: {
          en: "All 110 evaluated records with validation flags and final disposition.",
          es: "Los 110 registros evaluados con indicadores de validación y clasificación final.",
        },
        url: deliverableAssets.auditAllCsv,
        fileType: "csv",
      },
      {
        filename: "cleaned_records.csv",
        label: { en: "Retained Records (CSV)", es: "Registros Retenidos (CSV)" },
        description: {
          en: "The 100 deduplicated customer records retained after excluding duplicate rows.",
          es: "Los 100 registros únicos retenidos tras excluir las filas duplicadas.",
        },
        url: deliverableAssets.cleanedRecordsCsv,
        fileType: "csv",
      },
      {
        filename: "exceptions.csv",
        label: { en: "Exception Records (CSV)", es: "Registros con Excepciones (CSV)" },
        description: {
          en: "The 30 records classified as Needs review for manual follow-up.",
          es: "Los 30 registros clasificados como Needs review para revisión manual.",
        },
        url: deliverableAssets.exceptionsCsv,
        fileType: "csv",
      },
      {
        filename: "duplicates.csv",
        label: { en: "Excluded Duplicates (CSV)", es: "Duplicados Excluidos (CSV)" },
        description: {
          en: "The 10 duplicate rows excluded during deduplication.",
          es: "Las 10 filas duplicadas excluidas durante la deduplicación.",
        },
        url: deliverableAssets.duplicatesCsv,
        fileType: "csv",
      },
      {
        filename: "sql_execution.txt",
        label: { en: "SQL Execution Log", es: "Registro de Ejecución SQL" },
        description: {
          en: "Captured command-line output and exit code from running run_audit.py.",
          es: "Salida capturada en consola y código de salida al ejecutar run_audit.py.",
        },
        url: deliverableAssets.sqlExecutionTxt,
        fileType: "txt",
      },
    ],
  },
  {
    number: "03",
    id: "automated-data-cleaning-python",
    title: {
      en: "Automated Data Cleaning with Python",
      es: "Limpieza automatizada de datos con Python",
    },
    category: {
      en: "Python Data Cleaning & Automation",
      es: "Limpieza de Datos y Automatización con Python",
    },
    projectType: {
      en: "Personal Case Study",
      es: "Caso Práctico Personal",
    },
    tools: {
      en: ["Python", "CSV", "Data Cleaning", "Data Validation", "Automation"],
      es: ["Python", "CSV", "Limpieza de Datos", "Validación de Datos", "Automatización"],
    },
    description: {
      en: "A reproducible Python pipeline designed to standardize customer records, identify missing information, validate formats, detect duplicates, and automatically generate data quality reports.",
      es: "Un flujo reproducible en Python diseñado para estandarizar registros de clientes, identificar información faltante, validar formatos, detectar duplicados y generar reportes de calidad de datos automáticamente.",
    },
    coverImage: evidenceAssets.pythonExecution.url,
    disclaimer: {
      en: "Personal technical case study built on synthetic customer data. Screenshots and execution logs reflect actual Python program runs and automated unittest verification. Passing validation checks indicates rule compliance, not verified factual accuracy.",
      es: "Caso práctico técnico personal desarrollado con datos sintéticos de clientes. Las capturas y registros reflejan ejecuciones reales en Python y verificación automatizada con unittest. Aprobar las validaciones indica cumplimiento de reglas, no exactitud factual verificada.",
    },
    overview: {
      en: "This case study implements an automated Python data cleaning and validation pipeline over the same 110 synthetic customer records audited in Excel and SQL. The workflow standardizes fields, checks for conflicting duplicates, isolates exceptions, and verifies row-by-row parity against the SQLite audit through six automated tests.",
      es: "Este caso práctico implementa un flujo automatizado de limpieza y validación en Python sobre los mismos 110 registros sintéticos auditados en Excel y SQL. El proceso estandariza campos, verifica duplicados conflictivos, aísla excepciones y valida la paridad fila por fila frente a SQLite mediante seis pruebas automatizadas.",
    },
    problemStatement: {
      en: "Repeating data cleaning steps manually across recurring CSV exports introduces human error and drift between tools. Teams need a deterministic script with automated verification tests so every run produces consistent outputs and auditable exception logs.",
      es: "Repetir manualmente pasos de limpieza en exportaciones CSV recurrentes introduce errores humanos y discrepancias entre herramientas. Se requiere un script determinístico con pruebas automatizadas para garantizar resultados consistentes y reportes de excepciones auditables.",
    },
    objectives: {
      en: [
        "Process 110 synthetic customer records automatically from CSV input without altering source files.",
        "Apply deterministic normalization rules for text casing, whitespace, emails, and phone numbers.",
        "Identify duplicate rows and confirm whether any duplicate groups contain conflicting values.",
        "Generate structured JSON quality metrics and exception reports automatically.",
        "Verify rule behavior and row-by-row consistency with the SQL audit via automated tests.",
      ],
      es: [
        "Procesar automáticamente 110 registros sintéticos de clientes desde CSV sin modificar los archivos de origen.",
        "Aplicar reglas determinísticas de normalización para texto, espacios, correos y números telefónicos.",
        "Identificar filas duplicadas y comprobar si existen conflictos entre registros repetidos.",
        "Generar automáticamente métricas estructuradas en JSON y reportes de excepciones.",
        "Verificar el comportamiento de las reglas y la consistencia fila por fila con la auditoría SQL mediante pruebas automatizadas.",
      ],
    },
    dataset: {
      en: "The shared 110-row synthetic customer CSV dataset, allowing direct cross-engine comparison across Microsoft Excel (Project 01), SQLite (Project 02), and Python (Project 03).",
      es: "El conjunto CSV compartido de 110 filas sintéticas de clientes, permitiendo una comparación directa entre motores: Microsoft Excel (Proyecto 01), SQLite (Proyecto 02) y Python (Proyecto 03).",
    },
    methodology: {
      en: [
        "Read raw CSV records and normalize text fields while preserving empty values for completeness checks.",
        "Detect exact and key-based duplicates, tracking conflicting_duplicates explicitly (0 found).",
        "Validate email structure, 10-digit phone format, required field presence, and allowed account statuses.",
        "Export structured quality counts and exception tables for records requiring manual review.",
        "Execute verify_projects.py to run six unit and cross-engine consistency tests against the SQLite outputs.",
      ],
      es: [
        "Leer los registros CSV originales y normalizar campos de texto conservando vacíos para los controles de completitud.",
        "Detectar duplicados por identificador, registrando explícitamente conflicting_duplicates (0 encontrados).",
        "Validar estructura de correos, teléfonos de 10 dígitos, campos obligatorios y estados de cuenta permitidos.",
        "Exportar conteos estructurados de calidad y tablas de excepciones para los registros que requieren revisión manual.",
        "Ejecutar verify_projects.py para correr seis pruebas unitarias y de consistencia cruzada frente a los resultados de SQLite.",
      ],
    },
    dataCleaningProcess: {
      en: [
        "Stripped extraneous whitespace and standardized letter casing across names, cities, and statuses.",
        "Normalized email strings to lowercase and removed formatting hyphens from phone numbers.",
        "Excluded 10 duplicate rows to retain 100 unique customer records with 0 conflicting duplicates.",
        "Routed 30 non-compliant records into a dedicated exception report instead of fabricating missing data.",
      ],
      es: [
        "Eliminación de espacios sobrantes y estandarización de mayúsculas en nombres, ciudades y estados.",
        "Normalización de correos a minúsculas y eliminación de guiones en los números telefónicos.",
        "Exclusión de 10 filas duplicadas para conservar 100 registros únicos con 0 duplicados conflictivos.",
        "Derivación de 30 registros no conformes a un reporte dedicado de excepciones sin inventar datos faltantes.",
      ],
    },
    validationRules: {
      en: [
        "Blank ID & missing fields checks (test_blank_ids, test_missing): verified 14 rows with missing values.",
        "Normalization verification (test_normalize): verified deterministic text and contact formatting.",
        "Invalid value checks (test_invalid_values): verified 6 invalid emails, 5 invalid phones, and 5 invalid statuses.",
        "Duplicate detection check (test_duplicates): verified 10 duplicate rows excluded and 0 conflicting duplicates.",
        "Cross-engine parity check (test_cross_engine): verified row-by-row consistency with the SQLite audit.",
      ],
      es: [
        "Control de identificadores vacíos y campos faltantes (test_blank_ids, test_missing): 14 filas con valores faltantes.",
        "Verificación de normalización (test_normalize): formato determinístico de texto y contacto.",
        "Control de valores inválidos (test_invalid_values): 6 correos inválidos, 5 teléfonos inválidos y 5 estados inválidos.",
        "Control de duplicados (test_duplicates): 10 filas duplicadas excluidas y 0 duplicados conflictivos.",
        "Paridad entre motores (test_cross_engine): consistencia fila por fila verificada con la auditoría SQLite.",
      ],
    },
    codeExamples: pythonCodeExamples,
    results: [
      { value: "110", label: { en: "Records processed", es: "Registros procesados" } },
      { value: "100", label: { en: "Records retained", es: "Registros retenidos" } },
      { value: "10", label: { en: "Duplicate rows excluded", es: "Filas duplicadas excluidas" } },
      { value: "70", label: { en: "Records passed validation rules", es: "Registros que aprobaron validación" } },
      { value: "30", label: { en: "Records require further review", es: "Registros que requieren revisión" } },
      { value: "6 / 6", label: { en: "Automated tests passed", es: "Pruebas automatizadas aprobadas" } },
    ],
    resultsNote: {
      en: "Row-by-row consistency confirmed between the Python pipeline and the SQLite audit via test_cross_engine (0 conflicting duplicates).",
      es: "Consistencia fila por fila confirmada entre el flujo en Python y la auditoría SQLite mediante test_cross_engine (0 duplicados conflictivos).",
    },
    limitations: {
      en: [
        "Personal technical case study using synthetic data; does not represent a live production system or real client dataset.",
        "Automated validation checks confirm format and rule compliance only — they do not establish verified factual accuracy of customer data.",
        "Designed for batch CSV processing on a compact schema rather than distributed streaming workloads.",
        "The 30 records routed to exceptions require manual business verification before correction.",
      ],
      es: [
        "Caso práctico técnico personal con datos sintéticos; no representa un sistema en producción ni un conjunto de datos de cliente real.",
        "Las validaciones automatizadas confirman únicamente cumplimiento de formato y reglas; no establecen la exactitud factual verificada de los datos.",
        "Diseñado para procesamiento CSV por lotes sobre un esquema compacto y no para flujos distribuidos en tiempo real.",
        "Los 30 registros enviados a excepciones requieren verificación manual antes de su corrección.",
      ],
    },
    evidenceGallery: [
      {
        id: "03-python-execution",
        src: evidenceAssets.pythonExecution.url,
        width: evidenceAssets.pythonExecution.width,
        height: evidenceAssets.pythonExecution.height,
        caption: { en: "Actual program execution", es: "Ejecución real del programa" },
        alt: {
          en: "Terminal capture of clean_data.py executing with exit code 0 and printing verified JSON quality counts",
          es: "Captura de terminal de clean_data.py ejecutándose con código de salida 0 y mostrando el resumen JSON verificado",
        },
      },
      {
        id: "03-python-tests",
        src: evidenceAssets.pythonTests.url,
        width: evidenceAssets.pythonTests.width,
        height: evidenceAssets.pythonTests.height,
        caption: { en: "Automated quality tests", es: "Pruebas automatizadas de calidad" },
        alt: {
          en: "Execution output of verify_projects.py showing all 6 automated quality and cross-engine tests passing",
          es: "Salida de verify_projects.py mostrando las 6 pruebas automatizadas de calidad y consistencia cruzada aprobadas",
        },
      },
      {
        id: "03-python-exceptions",
        src: evidenceAssets.pythonExceptions.url,
        width: evidenceAssets.pythonExceptions.width,
        height: evidenceAssets.pythonExceptions.height,
        caption: { en: "Generated exception report", es: "Reporte de excepciones generado" },
        alt: {
          en: "Generated exception report highlighting customer records requiring manual review and their validation flags",
          es: "Reporte de excepciones generado destacando los registros de clientes que requieren revisión manual y sus indicadores",
        },
      },
    ],
    deliverables: [
      {
        filename: "python_execution.txt",
        label: { en: "Python Pipeline Execution Log", es: "Registro de Ejecución del Pipeline Python" },
        description: {
          en: "Verified console output from running clean_data.py with JSON quality summary.",
          es: "Salida verificada de consola al ejecutar clean_data.py con el resumen JSON de calidad.",
        },
        url: deliverableAssets.pythonExecutionTxt,
        fileType: "txt",
      },
      {
        filename: "tests_execution.txt",
        label: { en: "Automated Test Suite Log", es: "Registro de Pruebas Automatizadas" },
        description: {
          en: "Verified unittest output confirming all 6 automated tests passed in 0.002s.",
          es: "Salida verificada de unittest confirmando que las 6 pruebas automatizadas aprobaron en 0.002s.",
        },
        url: deliverableAssets.testsExecutionTxt,
        fileType: "txt",
      },
      {
        filename: "clean_data.py",
        label: { en: "Python Cleaning Script", es: "Script de Limpieza en Python" },
        description: {
          en: "Download will be enabled once the source Python script file is uploaded.",
          es: "La descarga se habilitará únicamente cuando se cargue el archivo fuente de Python.",
        },
        url: null,
        fileType: "py",
      },
      {
        filename: "verify_projects.py",
        label: { en: "Automated Verification Script", es: "Script de Verificación Automatizada" },
        description: {
          en: "Download will be enabled once the verification test script is uploaded.",
          es: "La descarga se habilitará únicamente cuando se cargue el script de pruebas de verificación.",
        },
        url: null,
        fileType: "py",
      },
    ],
  },
];
