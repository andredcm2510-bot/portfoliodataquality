-- SQLite 3.25+; synthetic customer records only.
-- raw_customers is loaded by run_audit.py. Source rows remain unchanged.
DROP VIEW IF EXISTS audit_results;
DROP VIEW IF EXISTS normalized_customers;
CREATE VIEW normalized_customers AS
WITH trimmed AS (
 SELECT source_row, trim(customer_id) AS customer_id,
 trim(customer_name) AS nm, lower(trim(email)) AS email,
 replace(trim(phone), '-', '') AS phone, trim(city) AS ct,
 trim(account_status) AS st
 FROM raw_customers
)
SELECT source_row, customer_id,
 -- Sample contains only one- or two-word names/cities. Preserve nulls.
 CASE WHEN instr(nm,' ')>0 THEN upper(substr(nm,1,1)) || lower(substr(nm,2,instr(nm,' ')-1)) || upper(substr(nm,instr(nm,' ')+1,1)) || lower(substr(nm,instr(nm,' ')+2)) ELSE upper(substr(nm,1,1)) || lower(substr(nm,2)) END AS customer_name,
 email, phone,
 CASE WHEN instr(ct,' ')>0 THEN upper(substr(ct,1,1)) || lower(substr(ct,2,instr(ct,' ')-1)) || upper(substr(ct,instr(ct,' ')+1,1)) || lower(substr(ct,instr(ct,' ')+2)) ELSE upper(substr(ct,1,1)) || lower(substr(ct,2)) END AS city,
 upper(substr(st,1,1)) || lower(substr(st,2)) AS account_status
FROM trimmed;
CREATE VIEW audit_results AS
WITH ranked AS (
 SELECT *, row_number() OVER (PARTITION BY customer_id ORDER BY source_row) AS occurrence
 FROM normalized_customers
), checks AS (
 SELECT *,
 CASE WHEN coalesce(customer_id,'')='' OR coalesce(customer_name,'')='' OR coalesce(email,'')='' OR coalesce(phone,'')='' OR coalesce(city,'')='' OR coalesce(account_status,'')='' THEN 1 ELSE 0 END AS missing_fields,
 CASE WHEN coalesce(email,'')<>'' AND (length(email)-length(replace(email,'@',''))<>1 OR instr(email,'@')<=1 OR instr(substr(email,instr(email,'@')+1),'.')<=1 OR substr(email,-1)='.' OR instr(email,' ')>0) THEN 1 ELSE 0 END AS email_issue,
 CASE WHEN coalesce(phone,'')<>'' AND (length(phone)<>10 OR phone GLOB '*[^0-9]*' OR cast(phone AS integer)<=0) THEN 1 ELSE 0 END AS phone_issue,
 CASE WHEN coalesce(account_status,'')<>'' AND account_status NOT IN ('Active','Inactive','Pending') THEN 1 ELSE 0 END AS status_issue,
 CASE WHEN occurrence>1 AND coalesce(customer_id,'')<>'' THEN 1 ELSE 0 END AS duplicate_row
 FROM ranked
)
SELECT source_row,customer_id,customer_name,email,phone,city,account_status,missing_fields,email_issue,phone_issue,status_issue,duplicate_row,
 CASE WHEN duplicate_row=1 THEN 'Excluded duplicate' WHEN missing_fields+email_issue+phone_issue+status_issue>0 THEN 'Needs review' ELSE 'Passed checks' END AS disposition
FROM checks;

-- Review all flagged records.
SELECT * FROM audit_results WHERE disposition='Needs review' ORDER BY source_row;
-- Inspect duplicate groups (including the original occurrence).
SELECT customer_id, count(*) AS occurrences FROM normalized_customers GROUP BY customer_id HAVING count(*)>1;
-- Summary; issue counts include duplicate rows, outcome counts do not.
SELECT count(*) AS source_records, sum(duplicate_row) AS duplicate_rows,
 sum(CASE WHEN duplicate_row=0 THEN 1 ELSE 0 END) AS retained_records,
 sum(missing_fields) AS rows_missing_fields, sum(email_issue) AS invalid_emails,
 sum(phone_issue) AS invalid_phones, sum(status_issue) AS invalid_statuses,
 sum(CASE WHEN disposition='Passed checks' THEN 1 ELSE 0 END) AS passed,
 sum(CASE WHEN disposition='Needs review' THEN 1 ELSE 0 END) AS needs_review
FROM audit_results;
