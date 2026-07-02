import { handleRouteError, ok } from "@/lib/server/apiResponses";
import { publicUser } from "@/lib/server/db";
import { requireUser } from "@/lib/server/security";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const { user } = await requireUser(request);
    return ok({ user: publicUser(user) });
  } catch (error) {
    return handleRouteError(error);
  }
}
