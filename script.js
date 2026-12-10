const candleButton = document.querySelector(".candle-toggle");
const candleLabel = document.querySelector(".toggle-label");

candleButton.addEventListener("click", () => {
  const isLit = document.body.classList.toggle("candlelit");
  candleButton.setAttribute("aria-pressed", String(isLit));
  candleLabel.textContent = isLit ? "Apagar vela" : "Acender vela";
});