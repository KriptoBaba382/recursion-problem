"use srict";
let meaning;
let hidenNum;

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}
randome = getRandomInt(100);

const isNumber = function (num) {
  return !isNaN(parseFloat(num)) && isFinite(num);
};
function askWithRecursion() {
  meaning = prompt("Загадай число от 1 до 100.");
  if (meaning == null) {
    alert("Игра окончена");
    return;
  }
  console.log(meaning);
  meaning = parseInt(meaning);
  hidenNum = isNumber(meaning);
  if (hidenNum == false) {
    alert("Введи число!");
    askWithRecursion();
  }
  if (meaning === randome) {
    alert("Поздравляю, Вы угадали!!!");
  }
  if (meaning < randome) {
    alert("Загаданное число больше");
    askWithRecursion();
  }
  if (meaning > randome) {
    alert("Загаданное число меньше");
    askWithRecursion();
  }
}
askWithRecursion();
