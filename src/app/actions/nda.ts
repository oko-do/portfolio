"use server";

import { startNdaSession } from "@/lib/nda";

export async function unlockNda(password: string) {
  return typeof password === "string" && password.length === 43 && startNdaSession(password);
}
