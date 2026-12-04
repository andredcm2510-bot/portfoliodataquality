import excelRawData from "@/assets/evidence/01_excel_raw_data.png.asset.json";
import excelQualityChecks from "@/assets/evidence/01_excel_quality_checks.png.asset.json";
import excelValidationFlags from "@/assets/evidence/01_excel_validation_flags.png.asset.json";
import excelCleanedRecords from "@/assets/evidence/01_excel_cleaned_records.png.asset.json";
import excelQualitySummary from "@/assets/evidence/01_excel_quality_summary.png.asset.json";
import sqlDuplicates from "@/assets/evidence/02_sql_duplicates.png.asset.json";
import sqlDisposition from "@/assets/evidence/02_sql_disposition.png.asset.json";
import sqlExceptions from "@/assets/evidence/02_sql_exceptions.png.asset.json";
import pythonExecution from "@/assets/evidence/03_python_execution.png.asset.json";
import pythonTests from "@/assets/evidence/03_python_tests.png.asset.json";
import pythonExceptions from "@/assets/evidence/03_python_exceptions.png.asset.json";

import excelWorkbookFile from "@/assets/downloads/Data_Quality_Customer_Records.xlsx.asset.json";
import auditAllCsvFile from "@/assets/downloads/audit_all.csv.asset.json";
import cleanedRecordsCsvFile from "@/assets/downloads/cleaned_records.csv.asset.json";
import duplicatesCsvFile from "@/assets/downloads/duplicates.csv.asset.json";
import exceptionsCsvFile from "@/assets/downloads/exceptions.csv.asset.json";
import summaryJsonFile from "@/assets/downloads/summary.json.asset.json";
import sqlExecutionTxtFile from "@/assets/downloads/sql_execution.txt.asset.json";
import pythonExecutionTxtFile from "@/assets/downloads/python_execution.txt.asset.json";
import testsExecutionTxtFile from "@/assets/downloads/tests_execution.txt.asset.json";

export const evidenceAssets = {
  excelRawData: { url: excelRawData.url, width: 1629, height: 465 },
  excelQualityChecks: { url: excelQualityChecks.url, width: 1624, height: 429 },
  excelValidationFlags: { url: excelValidationFlags.url, width: 1590, height: 470 },
  excelCleanedRecords: { url: excelCleanedRecords.url, width: 1920, height: 398 },
  excelQualitySummary: { url: excelQualitySummary.url, width: 1893, height: 991 },
  sqlDuplicates: { url: sqlDuplicates.url, width: 1600, height: 956 },
  sqlDisposition: { url: sqlDisposition.url, width: 1600, height: 700 },
  sqlExceptions: { url: sqlExceptions.url, width: 1600, height: 828 },
  pythonExecution: { url: pythonExecution.url, width: 1600, height: 828 },
  pythonTests: { url: pythonTests.url, width: 1600, height: 796 },
  pythonExceptions: { url: pythonExceptions.url, width: 1600, height: 892 },
};

export const deliverableAssets = {
  excelWorkbook: excelWorkbookFile.url,
  auditSql: "/downloads/audit.sql",
  runAuditPy: "/downloads/run_audit.py",
  customerAuditSqlite: "/downloads/customer_audit.sqlite",
  auditAllCsv: auditAllCsvFile.url,
  cleanedRecordsCsv: cleanedRecordsCsvFile.url,
  duplicatesCsv: duplicatesCsvFile.url,
  exceptionsCsv: exceptionsCsvFile.url,
  summaryJson: summaryJsonFile.url,
  sqlExecutionTxt: sqlExecutionTxtFile.url,
  pythonExecutionTxt: pythonExecutionTxtFile.url,
  testsExecutionTxt: testsExecutionTxtFile.url,
};