import pg from "pg";
import { config } from "../config.js";

// Return DATE columns as plain "YYYY-MM-DD" strings.
// By default pg turns them into JS Dates at local midnight, which can shift the day.
pg.types.setTypeParser(1082, (value) => value);

export const pool = new pg.Pool({ connectionString: config.databaseUrl });