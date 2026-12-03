// because Next hides thrown messages in production
export type ActionResult = { ok: true } | { ok: false; error: string };

/** calls an action, a crash or lost connection becomes a failed result too */
export async function runAction(
  action: () => Promise<ActionResult>,
  fallbackError: string,
): Promise<ActionResult> {
  try {
    return await action();
  } catch {
    return { ok: false, error: fallbackError };
  }
}
