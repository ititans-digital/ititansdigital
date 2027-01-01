/** Runs once when the website starts. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { watchPayments } = await import("@/lib/payments");
  watchPayments();
  const { watchMail } = await import("@/lib/mail");
  watchMail();
}
