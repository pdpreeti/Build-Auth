import { created, fail, handleRouteError } from "@/lib/server/apiResponses";
import { publicUser, readDatabase, writeDatabase } from "@/lib/server/db";
import { createToken, hashPassword, randomId } from "@/lib/server/security";
import { validateRegistration } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const input = validateRegistration(await request.json());
    const database = await readDatabase();

    if (database.users.some((user) => user.email === input.email)) {
      return fail("Email is already registered.", 409);
    }

    const requestedAdmin = input.role === "admin";
    const firstUser = database.users.length === 0;

    if (requestedAdmin && !firstUser) {
      const adminKey = request.headers.get("x-admin-registration-key");
      if (!process.env.ADMIN_REGISTRATION_KEY || adminKey !== process.env.ADMIN_REGISTRATION_KEY) {
        return fail("Admin registration requires a valid admin key.", 403);
      }
    }

    const user = {
      id: randomId("usr"),
      name: input.name,
      email: input.email,
      role: requestedAdmin ? "admin" : "user",
      passwordHash: hashPassword(input.password),
      createdAt: new Date().toISOString(),
    };

    database.users.push(user);
    await writeDatabase(database);

    return created({
      user: publicUser(user),
      token: createToken(user),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
