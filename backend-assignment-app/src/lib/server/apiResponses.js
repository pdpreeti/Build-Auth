export function ok(data, status = 200) {
  return Response.json({ success: true, data }, { status });
}

export function created(data) {
  return ok(data, 201);
}

export function noContent() {
  return new Response(null, { status: 204 });
}

export function fail(message, status = 400, details = null) {
  return Response.json(
    {
      success: false,
      error: {
        message,
        ...(details ? { details } : {}),
      },
    },
    { status }
  );
}

export function handleRouteError(error) {
  if (error?.status) {
    return fail(error.message, error.status, error.details);
  }

  console.error(error);
  return fail("Unexpected server error", 500);
}
