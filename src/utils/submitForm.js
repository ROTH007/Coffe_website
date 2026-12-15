// No backend has been configured for this site yet.
// Replace ENDPOINT_PLACEHOLDER with a real API/service endpoint before launch.
const ENDPOINT_PLACEHOLDER = "[FORM SUBMISSION ENDPOINT NOT CONFIGURED]";

export async function submitForm(formName, data) {
  console.log(`[${formName}] submission captured (not sent — endpoint is ${ENDPOINT_PLACEHOLDER}):`, data);
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { ok: true, sentToBackend: false };
}
