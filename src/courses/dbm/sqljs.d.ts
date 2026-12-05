declare module 'sql.js' {
  export type Database = { exec(sql: string): { columns: string[]; values: (string | number | null)[][] }[]; run(sql: string): void; create_function(name: string, fn: (...a: never[]) => unknown): void; close(): void };
  export type SqlJsStatic = { Database: new () => Database };
  export default function initSqlJs(config?: { locateFile?: (file: string) => string }): Promise<SqlJsStatic>;
}
