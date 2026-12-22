// Pour longueur et masse : facteur de conversion vers l'unité de base (m ou kg)
const units = {
  length: { m: ["Mètre (m)", 1], km: ["Kilomètre (km)", 1000], cm: ["Centimètre (cm)", 0.01], mi: ["Mile (mi)", 1609.344], ft: ["Pied (ft)", 0.3048] },
  mass: { kg: ["Kilogramme (kg)", 1], g: ["Gramme (g)", 0.001], t: ["Tonne (t)", 1000], lb: ["Livre (lb)", 0.45359237], oz: ["Once (oz)", 0.028349523] },
  temperature: { C: ["Celsius (°C)"], F: ["Fahrenheit (°F)"], K: ["Kelvin (K)"] },
};

const category = document.getElementById("category");
const valueInput = document.getElementById("value");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const swapButton = document.getElementById("swap");
const errorBox = document.getElementById("error");
const result = document.getElementById("result");

function fillUnits() {
  const keys = Object.keys(units[category.value]);
  [fromSelect, toSelect].forEach((select) => {
    select.textContent = "";
    keys.forEach((key) => {
      const option = new Option(units[category.value][key][0], key);
      select.add(option);
    });
  });
  toSelect.selectedIndex = 1; // évite "de A vers A" au départ
}

function convertTemperature(value, from, to) {
  let celsius = value;
  if (from === "F") celsius = (value - 32) * 5 / 9;
  if (from === "K") celsius = value - 273.15;
  if (to === "F") return celsius * 9 / 5 + 32;
  if (to === "K") return celsius + 273.15;
  return celsius;
}

function convert(value, from, to) {
  if (category.value === "temperature") return convertTemperature(value, from, to);
  const table = units[category.value];
  return value * table[from][1] / table[to][1];
}

function update() {
  const raw = valueInput.value.trim().replace(",", ".");
  if (raw === "") {
    errorBox.textContent = "";
    result.textContent = "Entrez une valeur pour voir le résultat.";
    return;
  }
  const value = Number(raw);
  if (Number.isNaN(value)) {
    errorBox.textContent = "La valeur doit être un nombre (ex. 12,5).";
    result.textContent = "—";
    return;
  }
  errorBox.textContent = "";
  const converted = Number(convert(value, fromSelect.value, toSelect.value).toPrecision(8));
  const format = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 6 });
  result.textContent = `${format(value)} ${fromSelect.value} = ${format(converted)} ${toSelect.value}`;
}

category.addEventListener("change", () => { fillUnits(); update(); });
[valueInput, fromSelect, toSelect].forEach((el) => el.addEventListener("input", update));
swapButton.addEventListener("click", () => {
  [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
  update();
});

fillUnits();
