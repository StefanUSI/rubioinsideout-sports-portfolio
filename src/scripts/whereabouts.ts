/** Marks the place that fits the current month. */
const month = String(new Date().getMonth() + 1);
for (const card of document.querySelectorAll<HTMLElement>("[data-where]")) {
  if (!card.dataset.months!.split(" ").includes(month)) continue;
  card.querySelector<HTMLElement>("[data-now]")!.hidden = false;
  for (const pin of document.querySelectorAll<HTMLElement>(`[data-pin="${card.dataset.where}"]`)) pin.dataset.here = "";
}
