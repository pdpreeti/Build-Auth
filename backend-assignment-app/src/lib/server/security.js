import crypto from "node:crypto";
import { readDatabase } from "./db";
import { routeError } from "./errors";

const JWT_SECRET =
  process.env.JWT_SECRET || "development-only-change-this-secret-before-deploy";
const TOKEN_TTL_SECONDS = 60 * 60 * 24;

function base64UrlEncode(input) {
  return Buffer.from(input).toString("base64url");
}

function base64UrlJson(input) {
  return base64UrlEncode(JSON.stringify(input));
}

function sign(value) {
  return crypto.createHmac("sha256", JWT_SECRET).update(value).digest("base64url");
}

export function randomId(prefix) {
  return `${prefix}_${crypto.randomUUID()}`;
}

export function sanitizeString(value) {
  return String(value ?? "")
    .replace(/[<>]/g, "")
    .trim();
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, 120000, 64, "sha512")
    .toString("hex");

  return `${salt}:${hash}`;
}

export function verifyPassword(password, storedPassword) {
  const [salt, storedHash] = storedPassword.split(":");
  const candidateHash = crypto
    .pbkdf2Sync(password, salt, 120000, 64, "sha512")
    .toString("hex");

  return crypto.timingSafeEqual(
    Buffer.from(candidateHash, "hex"),
    Buffer.from(storedHash, "hex")
  );
}

export function createToken(user) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlJson({ alg: "HS256", typ: "JWT" });
  const payload = base64UrlJson({
    sub: user.id,
    email: user.email,
    role: user.role,
    iat: now,
    exp: now + TOKEN_TTL_SECONDS,
  });
  const unsignedToken = `${header}.${payload}`;

  return `${unsignedToken}.${sign(unsignedToken)}`;
}

export function verifyToken(token) {
  const [header, payload, signature] = String(token || "").split(".");

  if (!header || !payload || !signature) {
    throw routeError(401, "Invalid or missing token");
  }

  const unsignedToken = `${header}.${payload}`;
  const expectedSignature = sign(unsignedToken);
  const signatureBuffer = Buffer.from(signature);
  const expectedSignatureBuffer = Buffer.from(expectedSignature);

  if (signatureBuffer.length !== expectedSignatureBuffer.length) {
    throw routeError(401, "Invalid or missing token");
  }

  if (!crypto.timingSafeEqual(signatureBuffer, expectedSignatureBuffer)) {
    throw routeError(401, "Invalid or missing token");
  }

  const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));

  if (!claims.exp || claims.exp < Math.floor(Date.now() / 1000)) {
    throw routeError(401, "Token expired");
  }

  return claims;
}

export async function requireUser(request) {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  const claims = verifyToken(token);
  const database = await readDatabase();
  const user = database.users.find((item) => item.id === claims.sub);

  if (!user) {
    throw routeError(401, "Authenticated user no longer exists");
  }

  return { user, database };
}

export function canAccessTask(user, task) {
  return user.role === "admin" || task.ownerId === user.id;
}
