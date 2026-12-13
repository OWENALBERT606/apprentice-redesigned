// Plain JavaScript so that scripts/admin.mjs can use it without a build.
import { randomBytes, randomInt, scrypt, timingSafeEqual } from "node:crypto";

const SETTINGS = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

/**
 * @param {string} password
 * @param {Buffer} salt
 * @returns {Promise<Buffer>}
 */
const derive = (password, salt) =>
  new Promise((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, 32, SETTINGS, (error, key) =>
      error ? reject(error) : resolve(key)
    )
  );

/** @param {string} password */
export async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await derive(password, salt);
  return `${salt.toString("base64url")}.${key.toString("base64url")}`;
}

/**
 * Takes as long for an account that doesn't exist, so the sign-in page can't
 * be used to find out who has one.
 * @param {string} password
 * @param {string | undefined} hash
 */
export async function verifyPassword(password, hash) {
  const [salt = "", key = ""] = (hash ?? "").split(".");
  const expected = Buffer.from(key, "base64url");
  const actual = await derive(password, Buffer.from(salt, "base64url"));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

/** Letters and digits that are hard to mix up, e.g. "hk4m-w7pq-x3td-9rfn". */
export function temporaryPassword() {
  const characters = "abcdefghjkmnpqrstuvwxyz23456789";
  return Array.from({ length: 4 }, () =>
    Array.from(
      { length: 4 },
      () => characters[randomInt(characters.length)]
    ).join("")
  ).join("-");
}
