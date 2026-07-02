import { created, handleRouteError, ok } from "@/lib/server/apiResponses";
import { writeDatabase } from "@/lib/server/db";
import { randomId, requireUser } from "@/lib/server/security";
import { validateTask } from "@/lib/server/validators";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const { user, database } = await requireUser(request);
    const tasks =
      user.role === "admin"
        ? database.tasks
        : database.tasks.filter((task) => task.ownerId === user.id);

    return ok({ tasks });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request) {
  try {
    const { user, database } = await requireUser(request);
    const input = validateTask(await request.json());
    const now = new Date().toISOString();
    const task = {
      id: randomId("tsk"),
      title: input.title,
      description: input.description,
      status: input.status,
      ownerId: user.id,
      createdAt: now,
      updatedAt: now,
    };

    database.tasks.unshift(task);
    await writeDatabase(database);

    return created({ task });
  } catch (error) {
    return handleRouteError(error);
  }
}
