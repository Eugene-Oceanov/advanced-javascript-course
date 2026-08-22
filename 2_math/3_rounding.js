"use strict";

console.log(Math.round(1.4)); // 1. Метод round округляет дробные до целого по математическим законам
console.log(Math.round(1.5)); // 2
console.log(Math.ceil(1.1)); // 2. Метод ceil округляет до большего целого
console.log(Math.floor(1.9)); // 1. Метод floor округляет до меньшего целого
console.log(Math.trunc(1.9471)); // 1. Метод trunc просто обрезает числа после запятой оставляя целое

console.log((1.49999).toFixed(1)); // "1.5". Числовой метод toFixed округляет число до указанного в аргументе количество знаков после запятой, но возвращает строку
console.log(Number((1.49999).toFixed(1))); // 1.5
