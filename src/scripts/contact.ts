/** Netlify removes its data-netlify marker from published pages, so the form is found by name.
 *  Sends the form in place and reports the result; typed text survives a failure. */
const form = document.querySelector<HTMLFormElement>('form[name="contact"]');

/** The WhatsApp button leads here (see WhatsApp.astro): the visitor only has to add a number. */
function prepareWhatsApp() {
  if (!form || location.hash !== "#whatsapp") return;
  const subject = form.elements.namedItem("subject") as HTMLInputElement;
  const message = form.elements.namedItem("message") as HTMLTextAreaElement;
  if (!subject.value) subject.value = form.dataset.whatsappSubject!;
  if (!message.value) message.value = form.dataset.whatsappMessage!;
}
prepareWhatsApp();
addEventListener("hashchange", prepareWhatsApp);
// A second click on the same link changes no address, so there is no hashchange.
document.addEventListener("click", (event) => { if ((event.target as Element).closest('a[href$="#whatsapp"]')) setTimeout(prepareWhatsApp); });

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
