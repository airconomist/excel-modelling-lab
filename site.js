const investment = document.getElementById("investment");
const figures = {
  gross: [2.0335155694918, 3, "RM", "bn"],
  gdp: [690.4863788539, 1, "RM", "m"],
  water: [8.7599791428, 2, "", "m m³"],
  energy: [22.9833557154, 2, "", " ktoe"],
  employment: [11651.054434726, 0, "", " persons"],
};

function updateScenario() {
  const ratio = Number(investment.value) / 1000;
  const amount = ratio === 0 ? "RM0" : `RM${ratio.toFixed(2)} billion`;
  document.getElementById("amount").textContent = amount;
  investment.setAttribute("aria-valuetext", amount);
  for (const [id, [baseline, decimals, prefix, suffix]] of Object.entries(figures)) {
    const number = (baseline * ratio).toLocaleString("en-MY", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    document.getElementById(id).textContent = prefix + number + suffix;
  }
}

investment.addEventListener("input", updateScenario);
document.getElementById("reset").addEventListener("click", () => {
  investment.value = investment.defaultValue;
  updateScenario();
});
updateScenario();
