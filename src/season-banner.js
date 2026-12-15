import { inWindow } from "./season-window.js";

// The home page lists every season pack (so links stay crawlable and work
// without JavaScript); this only promotes the pack whose window contains
// today, correcting a build that has been live across a season change.
const banner = document.querySelector("[data-season-banner]");
if (banner) {
  const cards = [...banner.querySelectorAll("[data-season-windows]")];
  const current = cards.find((card) =>
    inWindow(JSON.parse(card.dataset.seasonWindows)),
  );
  for (const card of cards) card.classList.toggle("is-current", card === current);
  if (current) {
    current.parentElement.prepend(current);
    const label = current.querySelector("[data-season-current-label]");
    if (label) label.hidden = false;
  }
}
