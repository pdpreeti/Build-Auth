import { fail, handleRouteError, ok } from "@/lib/server/apiResponses";
import { publicUser, readDatabase } from "@/lib/server/db";
import { createToken, verifyPassword } from "@/lib/server/security";
import { validateLogin } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const input = validateLogin(await request.json());
    const database = await readDatabase();
    const user = database.users.find((item) => item.email === input.email);

    if (!user || !verifyPassword(input.password, user.passwordHash)) {
      return fail("Invalid email or password.", 401);
    }

    return ok({
      user: publicUser(user),
      token: createToken(user),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
