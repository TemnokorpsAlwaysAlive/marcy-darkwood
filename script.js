const candleButton = document.querySelector(".candle-toggle");
const candleLabel = candleButton?.querySelector(".toggle-label");
const tearButton = document.querySelector(".tear-trigger");
const tearLabel = tearButton?.querySelector(".tear-label");
const hiddenPage = document.querySelector("#hidden-eyes");

function setRevealOpen(isOpen) {
  if (!hiddenPage) return;

  hiddenPage.hidden = !isOpen;
  candleButton?.setAttribute("aria-expanded", String(isOpen));
  tearButton?.setAttribute("aria-expanded", String(isOpen));

  if (tearLabel) {
    tearLabel.textContent = isOpen ? "Fechar o rasgo" : "Abrir o rasgo";
  }
}

candleButton?.addEventListener("click", () => {
  const isLit = document.body.classList.toggle("candlelit");

  candleButton.setAttribute("aria-pressed", String(isLit));

  if (candleLabel) {
    candleLabel.textContent = isLit ? "Apagar vela" : "Acender vela";
  }

  setRevealOpen(isLit);
});

tearButton?.addEventListener("click", () => {
  setRevealOpen(hiddenPage?.hidden ?? false);
});