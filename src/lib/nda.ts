import "server-only";
import { createDecipheriv, createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";

const cookieName = "portfolio-nda";
const sessionSeconds = 60 * 60 * 8;

function derive(purpose: string) {
  const value = process.env.NDA_KEY;
  if (!value || !/^[A-Za-z0-9_-]{43}$/.test(value)) return null;
  return createHmac("sha256", Buffer.from(value, "base64url")).update(purpose).digest();
}

function sign(expires: string) {
  const key = derive("session");
  return key && createHmac("sha256", key).update(expires).digest("base64url");
}

function matches(value: string, expected: string) {
  const input = Buffer.from(value);
  const target = Buffer.from(expected);
  return input.length === target.length && timingSafeEqual(input, target);
}

export async function hasNdaSession() {
  const value = (await cookies()).get(cookieName)?.value;
  const parts = value?.match(/^(\d{10})\.([A-Za-z0-9_-]{43})$/);
  if (!parts || Number(parts[1]) <= Math.floor(Date.now() / 1000)) return false;
  const signature = sign(parts[1]);
  return signature !== null && matches(parts[2], signature);
}

export async function startNdaSession(password: string) {
  const expected = derive("password")?.toString("base64url");
  if (!expected || !matches(password, expected)) return false;

  const expires = String(Math.floor(Date.now() / 1000) + sessionSeconds);
  (await cookies()).set(cookieName, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: sessionSeconds,
    path: "/",
  });
  return true;
}

const protectedSlugs = ["codearts-ide", "justtrack"];

export async function readNdaFile(slug: string, filename: string) {
  if (!protectedSlugs.includes(slug) || !/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(filename)) return null;
  const key = derive("content");
  if (!key) return null;

  try {
    const sealed = await readFile(path.join(process.cwd(), "content", "nda", slug, `${filename}.enc`));
    const decipher = createDecipheriv("aes-256-gcm", key, sealed.subarray(0, 12));
    decipher.setAAD(Buffer.from(`${slug}/${filename}`));
    decipher.setAuthTag(sealed.subarray(12, 28));
    return Buffer.concat([decipher.update(sealed.subarray(28)), decipher.final()]);
  } catch {
    return null;
  }
}
