 "use strict";

const output = document.getElementById("output");

function show(text) {
  output.textContent = text;
  console.log(text);
}

function readPositiveInteger(question) {
  const raw = prompt(question);
  if (raw === null) return null;
  const n = Number(raw.trim());
  if (!Number.isInteger(n) || n < 1 || n > 30) {
    alert("Введіть ціле число від 1 до 30.");
    return null;
  }
  return n;
}

// Завдання 1. Симетричний ромб із цифр: 1, 121, 12321...
function diamond(n) {
  const lines = [];
  for (let row = 1; row <= 2 * n - 1; row++) {
    const level = row <= n ? row : 2 * n - row;
    let digits = "";
    for (let j = 1; j <= level; j++) digits += String(j % 10);
    for (let j = level - 1; j >= 1; j--) digits += String(j % 10);
    lines.push(" ".repeat(n - level) + digits);
  }
  return lines.join("\n");
}
function task1() {
  const n = readPositiveInteger("Введіть розмір ромба n (1–30):");
  if (n === null) return;
  show("Ромб для n = " + n + ":\n" + diamond(n));
}

// Завдання 2. Приклад ряду 1 + 1/2 + ... + 1/n.
// Формула ряду відсутня у наданому тексті методичних матеріалів.
function harmonicSeries(n) {
  let sum = 0;
  const terms = [];
  for (let i = 1; i <= n; i++) {
    terms.push(i === 1 ? "1" : "1/" + i);
    sum += 1 / i;
  }
  return { text: terms.join(" + "), sum };
}
function task2() {
  const n = readPositiveInteger("Введіть кількість членів ряду n (1–30):");
  if (n === null) return;
  const result = harmonicSeries(n);
  show("Ряд: " + result.text + "\nСума: " + result.sum.toFixed(6));
}

// Завдання 3. Гра з випадковим цілим числом від 1 до 20.
function task3() {
  const secret = Math.floor(Math.random() * 20) + 1;
  let attempts = 0;
  while (true) {
    const raw = prompt("Вгадайте число від 1 до 20 (Скасувати — вихід):");
    if (raw === null) {
      show("Гру завершено. Кількість спроб: " + attempts);
      return;
    }
    const guess = Number(raw.trim());
    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
      alert("Введіть ціле число від 1 до 20.");
      continue;
    }
    attempts++;
    if (guess === secret) {
      const message = "Правильно! Число: " + secret + ". Спроб: " + attempts;
      alert(message);
      show(message);
      break;
    }
    alert(guess < secret ? "Загадане число більше." : "Загадане число менше.");
  }
}

// Демонстрація do-while і switch, які також розглядаються у темі.
function demoOperators() {
  let i = 1, text = "do-while: ";
  do { text += i + (i < 3 ? ", " : ""); i++; } while (i <= 3);
  const action = "for";
  switch (action) {
    case "for": text += "\nswitch: вибрано цикл for"; break;
    default: text += "\nswitch: інша команда";
  }
  show(text);
}
document.getElementById("task1").addEventListener("click", task1);
document.getElementById("task2").addEventListener("click", task2);
document.getElementById("task3").addEventListener("click", task3);
document.getElementById("demo").addEventListener("click", demoOperators);

// Результат при першому відкритті сторінки.
show("Лабораторна робота №10. Варіант 1.\nОберіть завдання.");
