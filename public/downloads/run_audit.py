"""Load the CSV, execute SQLite audit and export reproducible evidence."""
import csv, json, sqlite3
from pathlib import Path
BASE = Path(__file__).resolve().parent
FIELDS = ['source_row','customer_id','customer_name','email','phone','city','account_status']

def main():
    out = BASE / 'results'; out.mkdir(exist_ok=True)
    with sqlite3.connect(out / 'customer_audit.sqlite') as con:
        con.row_factory = sqlite3.Row
        con.executescript('DROP VIEW IF EXISTS audit_results; DROP VIEW IF EXISTS normalized_customers; DROP TABLE IF EXISTS raw_customers; CREATE TABLE raw_customers (source_row INTEGER PRIMARY KEY, customer_id TEXT, customer_name TEXT, email TEXT, phone TEXT, city TEXT, account_status TEXT);')
        with (BASE.parent / 'shared/customers_raw.csv').open(encoding='utf-8', newline='') as f:
            con.executemany('INSERT INTO raw_customers VALUES (?,?,?,?,?,?,?)', ([int(r['source_row']), *[r[k] or None for k in FIELDS[1:]]] for r in csv.DictReader(f)))
        con.executescript((BASE / 'audit.sql').read_text(encoding='utf-8'))
        for name, query in {'audit_all':'SELECT * FROM audit_results ORDER BY source_row','cleaned_records':"SELECT * FROM audit_results WHERE duplicate_row=0 ORDER BY source_row",'exceptions':"SELECT * FROM audit_results WHERE disposition='Needs review' ORDER BY source_row",'duplicates':"SELECT * FROM audit_results WHERE duplicate_row=1 ORDER BY source_row"}.items():
            cur=con.execute(query)
            with (out / f'{name}.csv').open('w',encoding='utf-8',newline='') as f:
                writer=csv.writer(f); writer.writerow([d[0] for d in cur.description]); writer.writerows(cur)
        summary=dict(con.execute('''SELECT count(*) AS source_records,sum(duplicate_row) AS duplicate_rows,sum(1-duplicate_row) AS retained_records,sum(missing_fields) AS rows_missing_fields,sum(email_issue) AS invalid_emails,sum(phone_issue) AS invalid_phones,sum(status_issue) AS invalid_statuses,sum(disposition='Passed checks') AS passed,sum(disposition='Needs review') AS needs_review FROM audit_results''').fetchone())
    (out/'summary.json').write_text(json.dumps(summary,indent=2)+'\n',encoding='utf-8')
    print(json.dumps(summary,indent=2))
if __name__=='__main__': main()
