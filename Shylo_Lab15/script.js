// ЛЗ 1.15. Умовні конструкції та цикли в JavaScript. Виконав: Шило Максим, 303-ТН
const out = document.getElementById('output');
const print = (title, text) => {
  const block = document.createElement('section');
  block.innerHTML = `<h3>${title}</h3><pre>${text}</pre>`;
  out.appendChild(block);
  console.log(`${title}\n${text}`);
};

// 1. Прості числа від 0 до 100 (цикл while)
function task1() {
  const primes = [];
  let n = 2;
  while (n <= 100) {
    let isPrime = true;
    let d = 2;
    while (d * d <= n) {
      if (n % d === 0) { isPrime = false; break; }
      d++;
    }
    if (isPrime) primes.push(n);
    n++;
  }
  print('1. Прості числа від 0 до 100', primes.join(', '));
}

// 2. Числа від 0 до 10 з описом (цикл do...while)
function task2() {
  const lines = [];
  let i = 0;
  do {
    if (i === 0) lines.push(`${i} – це нуль`);
    else if (i % 2 === 0) lines.push(`${i} – парне число`);
    else lines.push(`${i} – непарне число`);
    i++;
  } while (i <= 10);
  print('2. Парні та непарні числа від 0 до 10', lines.join('\n'));
}

// 3. Ділимо 10000 на 2, поки результат не стане менше 50
function task3() {
  const numb = 10000;
  let result = numb;
  let counter = 0;
  while (result >= 50) {
    result /= 2;
    counter++;
  }
  console.log('result =', result, 'counter =', counter);
  print('3. Ділення 10000 на 2', `result = ${result}\ncounter = ${counter}`);
}

// 4. Пора року та назва місяця (prompt / alert)
function task4() {
  const month = Number(prompt('Введіть номер місяця (1–12):', '1'));
  const names = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень',
    'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    alert('Помилка: потрібно ввести ціле число від 1 до 12');
    return;
  }
  let season;
  if (month === 12 || month <= 2) season = 'зима';
  else if (month <= 5) season = 'весна';
  else if (month <= 8) season = 'літо';
  else season = 'осінь';
  alert(`${month} – ${names[month - 1]}, пора року: ${season}`);
  print('4. Місяць і пора року', `${month} – ${names[month - 1]}, ${season}`);
}

// 5. Цельсій -> Фаренгейт
function task5() {
  const tc = Number(prompt('Введіть температуру в градусах Цельсія:', '20'));
  if (Number.isNaN(tc)) { alert('Потрібно ввести число'); return; }
  const tf = (9 / 5) * tc + 32;
  alert(`${tc} °C = ${tf.toFixed(1)} °F`);
  print('5. Цельсій → Фаренгейт', `${tc} °C = ${tf.toFixed(1)} °F`);
}

// 6. День тижня за номером (switch)
function task6() {
  const n = Number(prompt('Введіть число від 1 до 7:', '1'));
  let day;
  switch (n) {
    case 1: day = 'Понеділок'; break;
    case 2: day = 'Вівторок'; break;
    case 3: day = 'Середа'; break;
    case 4: day = 'Четвер'; break;
    case 5: day = "П'ятниця"; break;
    case 6: day = 'Субота'; break;
    case 7: day = 'Неділя'; break;
    default: day = 'Помилка: число має бути від 1 до 7';
  }
  document.getElementById('day').textContent = `${n} – ${day}`;
  print('6. День тижня', `${n} – ${day}`);
}

task1();
task2();
task3();
document.getElementById('btn4').addEventListener('click', task4);
document.getElementById('btn5').addEventListener('click', task5);
document.getElementById('btn6').addEventListener('click', task6);
