/** Netlify removes its data-netlify marker from published pages, so the form is found by name.
 *  Sends the form in place and reports the result; typed text survives a failure. */
const form = document.querySelector<HTMLFormElement>('form[name="contact"]');
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button")!;
  const status = form.querySelector("[role=status]")!;
  button.disabled = true;
  status.textContent = form.dataset.sending!;
  try {
    const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
    const response = await fetch("/", { method: "POST", body });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    status.textContent = form.dataset.success!;
  } catch {
    status.textContent = form.dataset.error!;
  } finally {
    button.disabled = false;
  }
});
