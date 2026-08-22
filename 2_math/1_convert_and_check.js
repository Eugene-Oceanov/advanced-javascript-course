"use strict";

console.log(10 === 10.0); //true
// в js нет отдельного типа для чисел с плавающей точкой, как в с#, потому что все числа в js являются таковыми по умолчанию

console.log(0.1 + 0.2 === 0.3); //false
console.log(0.1 + 0.2); // 0.30000000000000004
// Такие результаты получается потому, что на уровне движка, js работает с числами в бинарном формате. Это вызывает недостаток точности хранения
// Отсюда получаются такие мемные моменты

// Преобразование строки в число
console.log(typeof Number("10")); // number
console.log(typeof +"20"); // number
// В сути одно и то же, но конвертация через Number() просто более явная и читаемая
console.log(typeof Number.parseInt("10")); // number
// Метод parseInt может принимает вторым аргументом систему исчисления, в которой надо привести строку в число. 2 - двоичная, 10 - десятиричная
// По умолчанию конвертация в десятиричную систему
console.log(Number.parseInt("10", 10)); // 10
console.log(Number.parseInt("10", 2)); // 2
console.log(Number.parseInt("11", 2)); // 3
console.log(Number.parseInt("100", 2)); // 4
console.log(Number.parseInt("101", 2)); // 5
// parseInt также парсит строку с текстом, но только в случае, если строка начинается с числа
console.log(Number.parseInt("69 sec")); // 69
console.log(Number.parseInt("sec 69")); // NaN

// parseInt работает только для целых. Для дробных есть parseFloat
console.log(Number.parseInt("10.5")); // 10
console.log(Number.parseInt("69.5 sec")); // 69
console.log(Number.parseInt("sec 69.5")); // NaN
console.log(Number.parseFloat("10.5")); // 10.5
console.log(Number.parseFloat("69.5 sec")); // 69.5
console.log(Number.parseFloat("sec 69.5")); // NaN
