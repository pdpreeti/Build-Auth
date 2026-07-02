export const runtime = "nodejs";

export async function GET() {
  return Response.json({
    openapi: "3.0.3",
    info: {
      title: "Backend Intern Assignment API",
      version: "1.0.0",
      description:
        "Versioned REST API with JWT authentication, role-based access, validation, and task CRUD.",
    },
    servers: [{ url: "/api/v1" }],
    tags: [
      { name: "Auth", description: "Registration, login, and profile" },
      { name: "Tasks", description: "Protected CRUD endpoints" },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    paths: {
      "/auth/register": {
        post: {
          tags: ["Auth"],
          summary: "Register a user",
          description:
            "First registered admin is allowed. Later admin registrations require x-admin-registration-key.",
        },
      },
      "/auth/login": {
        post: { tags: ["Auth"], summary: "Login and receive a JWT" },
      },
      "/auth/me": {
        get: {
          tags: ["Auth"],
          summary: "Return current user",
          security: [{ bearerAuth: [] }],
        },
      },
      "/tasks": {
        get: {
          tags: ["Tasks"],
          summary: "List tasks",
          description: "Users see their own tasks. Admins see every task.",
          security: [{ bearerAuth: [] }],
        },
        post: {
          tags: ["Tasks"],
          summary: "Create a task",
          security: [{ bearerAuth: [] }],
        },
      },
      "/tasks/{id}": {
        get: {
          tags: ["Tasks"],
          summary: "Read one task",
          security: [{ bearerAuth: [] }],
        },
        put: {
          tags: ["Tasks"],
          summary: "Update one task",
          security: [{ bearerAuth: [] }],
        },
        delete: {
          tags: ["Tasks"],
          summary: "Delete one task",
          security: [{ bearerAuth: [] }],
        },
      },
    },
  });
}
