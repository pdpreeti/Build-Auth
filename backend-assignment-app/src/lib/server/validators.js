import { routeError } from "./errors";
import { sanitizeString } from "./security";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ROLES = new Set(["user", "admin"]);
const ALLOWED_TASK_STATUS = new Set(["todo", "in-progress", "done"]);

export function validateRegistration(input) {
  const name = sanitizeString(input?.name);
  const email = sanitizeString(input?.email).toLowerCase();
  const password = String(input?.password || "");
  const role = sanitizeString(input?.role || "user").toLowerCase();
  const errors = {};

  if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "A valid email is required.";
  }

  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!ALLOWED_ROLES.has(role)) {
    errors.role = "Role must be user or admin.";
  }

  if (Object.keys(errors).length) {
    throw routeError(422, "Validation failed", errors);
  }

  return { name, email, password, role };
}

export function validateLogin(input) {
  const email = sanitizeString(input?.email).toLowerCase();
  const password = String(input?.password || "");

  if (!EMAIL_PATTERN.test(email) || !password) {
    throw routeError(422, "Email and password are required.");
  }

  return { email, password };
}

export function validateTask(input, partial = false) {
  const title = sanitizeString(input?.title);
  const description = sanitizeString(input?.description);
  const status = sanitizeString(input?.status || "todo").toLowerCase();
  const errors = {};

  if (!partial || input?.title !== undefined) {
    if (title.length < 3) {
      errors.title = "Title must be at least 3 characters.";
    }
  }

  if (!partial || input?.status !== undefined) {
    if (!ALLOWED_TASK_STATUS.has(status)) {
      errors.status = "Status must be todo, in-progress, or done.";
    }
  }

  if (Object.keys(errors).length) {
    throw routeError(422, "Validation failed", errors);
  }

  return {
    ...(partial ? {} : { title }),
    ...(input?.title !== undefined ? { title } : {}),
    ...(input?.description !== undefined || !partial ? { description } : {}),
    ...(input?.status !== undefined || !partial ? { status } : {}),
  };
}
