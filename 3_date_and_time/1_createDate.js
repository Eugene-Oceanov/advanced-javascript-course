"use strict";

const now = new Date();
console.log(now); // 2026-08-27T21:43:13.804Z

// При создании даты можно передавать в качестве аргумента строку с нужной датой. Валидируются и преобразовываются  в объект не все варианты записи, но довольно много. См. доку.
console.log(new Date("10-30-2024")); // 2024-10-29T21:00:00.000Z
console.log(new Date("2024/10/30")); // 2024-10-29T21:00:00.000Z
console.log(new Date("30 october 2024")); // 2024-10-29T21:00:00.000Z
console.log(new Date("10.30.2024")); // 2024-10-29T21:00:00.000Z
console.log(new Date("30 октября 2024")); // Invalid Date

// Числа можно передавать и не строками а ращными аргументами
console.log(new Date(2024, 10, 30)); // 2024-11-29T21:00:00.000Z
console.log(new Date(2024, 10, 62)); // 2024-12-31T21:00:00.000Z. При передаче некорректного количества дней в месяце, интерпритатор просто прибавляет лишние дни к указанной дате
console.log(new Date(2024, 10, 30 + 100)); // 2025-03-09T21:00:00.000Z
console.log(new Date(0)); // 1970-01-01T00:00:00.000Z. 0 мс, начало UNIX времени
console.log(new Date(2 * 24 * 60 * 60 * 1000));
console.log(Date.now()); // 1787869519924
console.log(new Date(Date.now())); // 2026-08-27T22:25:50.465Z

console.log(now.getFullYear()); // 2026
console.log(now.getMonth()); // 7
console.log(now.getDate()); // 28
console.log(now.getDay()); // 5
// и тд
// Также как get, можно использовать и set
console.log(now.setFullYear(2048)); // 2482180217707
console.log(new Date(now.setFullYear(2048))); //2048-08-27T22:30:56.731Z
