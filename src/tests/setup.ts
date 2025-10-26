import { db } from "../db";
import { entries } from "../db/schema";

export async function clearDatabase() {
  await db.delete(entries);
}
