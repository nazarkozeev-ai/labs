"use strict";
// Варіант 1: функції та функціональні вирази
function calculateSum(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("n має бути невід’ємним цілим числом");
  return n * (n + 1) / 2;
}
const multiply = function(a, b) { return a * b; };
const power = (a, b) => a ** b;
// Сума 1 + 1/2 + ... + 1/n (гармонічний ряд).
function harmonicSeries(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("n має бути невід’ємним цілим числом");
  if (n === 0) return 0;
  return 1 / n + harmonicSeries(n - 1);
}
function createMultiplier(multiplier) {
  return function(value) { return multiplier * value; };
}
function processSet(set, callback) {
  if (!(set instanceof Set) || typeof callback !== "function") throw new TypeError("Очікується Set і функція");
  const results = [];
  for (const item of set) results.push(callback(item));
  return results;
}
function runTask(id) {
  let result;
  switch (id) {
    case 1: result = `calculateSum(10) = ${calculateSum(10)}`; break;
    case 2: result = `multiply(6, 7) = ${multiply(6, 7)}`; break;
    case 3: result = `power(2, 5) = ${power(2, 5)}`; break;
    case 4: result = `harmonicSeries(5) = ${harmonicSeries(5).toFixed(6)}`; break;
    case 5: result = `createMultiplier(3)(8) = ${createMultiplier(3)(8)}`; break;
    case 6: result = `processSet(new Set([1,2,3]), x => x*x) = ${processSet(new Set([1,2,3]), x => x*x).join(", ")}`; break;
    default: throw new Error("Невідоме завдання");
  }
  console.log(result);
  if (typeof document !== "undefined") document.getElementById("output").textContent = result;
  return result;
}
if (typeof document !== "undefined") {
  document.querySelectorAll("button[data-task]").forEach(button =>
    button.addEventListener("click", () => runTask(Number(button.dataset.task))));
  document.getElementById("output").textContent = "Оберіть завдання для запуску";
}
if (typeof module !== "undefined") module.exports = { calculateSum, multiply, power, harmonicSeries, createMultiplier, processSet, runTask };
