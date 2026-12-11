const candleButton = document.querySelector(".candle-toggle");
const candleLabel = candleButton?.querySelector(".toggle-label");

candleButton?.addEventListener("click", () => {
  const isLit = document.body.classList.toggle("candlelit");

  candleButton.setAttribute("aria-pressed", String(isLit));

  if (candleLabel) {
    candleLabel.textContent = isLit ? "Apagar vela" : "Acender vela";
  }
});

const tearButton = document.querySelector(".tear-trigger");
const hiddenPage = document.querySelector("#hidden-eyes");
const tearLabel = tearButton?.querySelector(".tear-label");

if (tearButton && hiddenPage) {
  tearButton.addEventListener("click", () => {
    const isOpen = tearButton.getAttribute("aria-expanded") !== "true";

    tearButton.setAttribute("aria-expanded", String(isOpen));
    hiddenPage.hidden = !isOpen;

    if (tearLabel) {
      tearLabel.textContent = isOpen ? "Fechar o rasgo" : "Abrir o rasgo";
    }
  });
}