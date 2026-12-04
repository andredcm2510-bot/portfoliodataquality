import { ProjectCodeExample } from "./projects";

export const sqlCodeExamples: ProjectCodeExample[] = [
  {
    title: {
      en: "Normalization & Audit Classification Views (audit.sql)",
      es: "Vistas de Normalización y Clasificación de Auditoría (audit.sql)",
    },
    language: "SQL (SQLite)",
    description: {
      en: "Window functions (ROW_NUMBER) detect duplicate customer IDs while CASE expressions evaluate completeness, email format, 10-digit phone numbers, and allowed account statuses without modifying raw_customers.",
      es: "Las funciones de ventana (ROW_NUMBER) detectan identificadores duplicados mientras las expresiones CASE evalúan completitud, formato de correo, teléfonos de 10 dígitos y estados permitidos sin alterar raw_customers.",
    },
    code: `CREATE VIEW audit_results AS
WITH ranked AS (
  SELECT *, row_number() OVER (PARTITION BY customer_id ORDER BY source_row) AS occurrence
  FROM normalized_customers
), checks AS (
  SELECT *,
    CASE WHEN coalesce(customer_id,'')='' OR coalesce(customer_name,'')=''
           OR coalesce(email,'')='' OR coalesce(phone,'')=''
           OR coalesce(city,'')='' OR coalesce(account_status,'')='' THEN 1 ELSE 0 END AS missing_fields,
    CASE WHEN coalesce(email,'')<>'' AND (length(email)-length(replace(email,'@',''))<>1
           OR instr(email,'@')<=1 OR instr(substr(email,instr(email,'@')+1),'.')<=1
           OR substr(email,-1)='.' OR instr(email,' ')>0) THEN 1 ELSE 0 END AS email_issue,
    CASE WHEN coalesce(phone,'')<>'' AND (length(phone)<>10 OR phone GLOB '*[^0-9]*'
           OR cast(phone AS integer)<=0) THEN 1 ELSE 0 END AS phone_issue,
    CASE WHEN coalesce(account_status,'')<>''
           AND account_status NOT IN ('Active','Inactive','Pending') THEN 1 ELSE 0 END AS status_issue,
    CASE WHEN occurrence>1 AND coalesce(customer_id,'')<>'' THEN 1 ELSE 0 END AS duplicate_row
  FROM ranked
)
SELECT source_row, customer_id, customer_name, email, phone, city, account_status,
       missing_fields, email_issue, phone_issue, status_issue, duplicate_row,
       CASE WHEN duplicate_row=1 THEN 'Excluded duplicate'
            WHEN missing_fields+email_issue+phone_issue+status_issue>0 THEN 'Needs review'
            ELSE 'Passed checks' END AS disposition
FROM checks;`,
  },
  {
    title: {
      en: "Summary & Exception Queries (audit.sql)",
      es: "Consultas de Resumen y Excepciones (audit.sql)",
    },
    language: "SQL (SQLite)",
    description: {
      en: "Aggregation and filtering queries used to isolate flagged records, inspect duplicate groups, and generate the verified audit metrics.",
      es: "Consultas de agregación y filtrado utilizadas para aislar registros marcados, inspeccionar grupos duplicados y generar las métricas verificadas de auditoría.",
    },
    code: `-- Review all flagged records
SELECT * FROM audit_results WHERE disposition = 'Needs review' ORDER BY source_row;

-- Inspect duplicate groups (including the original occurrence)
SELECT customer_id, count(*) AS occurrences
FROM normalized_customers
GROUP BY customer_id
HAVING count(*) > 1;

-- Summary metrics
SELECT count(*) AS source_records,
       sum(duplicate_row) AS duplicate_rows,
       sum(CASE WHEN duplicate_row=0 THEN 1 ELSE 0 END) AS retained_records,
       sum(CASE WHEN disposition='Passed checks' THEN 1 ELSE 0 END) AS passed,
       sum(CASE WHEN disposition='Needs review' THEN 1 ELSE 0 END) AS needs_review
FROM audit_results;`,
  },
];

export const pythonCodeExamples: ProjectCodeExample[] = [
  {
    title: {
      en: "Pipeline Execution Output (python_execution.txt)",
      es: "Salida de Ejecución del Pipeline (python_execution.txt)",
    },
    language: "Terminal / JSON",
    description: {
      en: "Actual output produced by running clean_data.py on the 110 synthetic customer records, matching the SQL audit summary row by row.",
      es: "Salida real producida al ejecutar clean_data.py sobre los 110 registros sintéticos de clientes, coincidiendo fila por fila con el resumen de la auditoría SQL.",
    },
    code: `Command: python 03_python_cleaning/clean_data.py
Exit code: 0

{
  "source_records": 110,
  "duplicate_rows": 10,
  "retained_records": 100,
  "rows_missing_fields": 14,
  "invalid_emails": 6,
  "invalid_phones": 5,
  "invalid_statuses": 5,
  "passed": 70,
  "needs_review": 30,
  "conflicting_duplicates": 0
}`,
  },
  {
    title: {
      en: "Automated Verification Suite (tests_execution.txt)",
      es: "Suite de Verificación Automatizada (tests_execution.txt)",
    },
    language: "unittest Output",
    description: {
      en: "Six automated tests validating blank identifiers, normalization rules, missing fields, invalid values, duplicate exclusion, and cross-engine consistency between Python and SQLite.",
      es: "Seis pruebas automatizadas que validan identificadores vacíos, reglas de normalización, campos faltantes, valores inválidos, exclusión de duplicados y consistencia cruzada entre Python y SQLite.",
    },
    code: `Command: python verify_projects.py
Exit code: 0

test_blank_ids (__main__.QualityTests.test_blank_ids) ... ok
test_cross_engine (__main__.QualityTests.test_cross_engine) ... ok
test_duplicates (__main__.QualityTests.test_duplicates) ... ok
test_invalid_values (__main__.QualityTests.test_invalid_values) ... ok
test_missing (__main__.QualityTests.test_missing) ... ok
test_normalize (__main__.QualityTests.test_normalize) ... ok

----------------------------------------------------------------------
Ran 6 tests in 0.002s

OK`,
  },
];