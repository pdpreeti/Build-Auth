import { fail, handleRouteError, noContent, ok } from "@/lib/server/apiResponses";
import { writeDatabase } from "@/lib/server/db";
import { canAccessTask, requireUser } from "@/lib/server/security";
import { validateTask } from "@/lib/server/validators";

export const runtime = "nodejs";

function findTask(database, id) {
  const index = database.tasks.findIndex((task) => task.id === id);
  return { index, task: index >= 0 ? database.tasks[index] : null };
}

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const { user, database } = await requireUser(request);
    const { task } = findTask(database, id);

    if (!task) {
      return fail("Task not found.", 404);
    }

    if (!canAccessTask(user, task)) {
      return fail("You do not have access to this task.", 403);
    }

    return ok({ task });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { user, database } = await requireUser(request);
    const { index, task } = findTask(database, id);

    if (!task) {
      return fail("Task not found.", 404);
    }

    if (!canAccessTask(user, task)) {
      return fail("You do not have access to this task.", 403);
    }

    const input = validateTask(await request.json(), true);
    const nextTask = {
      ...task,
      ...input,
      updatedAt: new Date().toISOString(),
    };

    database.tasks[index] = nextTask;
    await writeDatabase(database);

    return ok({ task: nextTask });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const { user, database } = await requireUser(request);
    const { index, task } = findTask(database, id);

    if (!task) {
      return fail("Task not found.", 404);
    }

    if (!canAccessTask(user, task)) {
      return fail("You do not have access to this task.", 403);
    }

    database.tasks.splice(index, 1);
    await writeDatabase(database);

    return noContent();
  } catch (error) {
    return handleRouteError(error);
  }
}
