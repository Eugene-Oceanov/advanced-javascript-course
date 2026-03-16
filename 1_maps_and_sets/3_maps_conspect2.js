// Варианты создания мапов
// Есть вариант при создании мапы, передать в нее массив массивов
const mapFromArray = new Map([
  ["key", "value"],
  [1, 2],
  [false, true],
]);
console.log(mapFromArray); // Map (3) { "key" => "value", 1 => 2, false => true }

// Также, мапу можно создать из объекта с помощью встроенного метода Object.entries
const object = {
  key: "value",
  name: "surname",
  one: "two",
};
console.log(Object.entries(object)); // Массив массивов [[ 'key', 'value' ], [ 'name', 'surname' ], [ 'one', 'two' ]]

const mapFromObject = new Map(Object.entries(object));
console.log(mapFromObject); // Map(3) { 'key' => 'value', 'name' => 'surname', 'one' => 'two' }
// к слову, помимо всех описанных ранее плюсов, так можно быстро получить размер объекта

// Итерация по Map
const mapIteration = new Map([
  ["new year", 31.12],
  ["birthday", 12.01],
  ["female day", 8.03],
  ["cosmonautics day", 12.04],
  ["day of victory", 9.05],
]);

// Если вкратце, то итерация происходит стандартным циклом for-of
for (const entry of mapIteration) {
  console.log(entry);
  //   элементы мапы выводятся как массивы, как они были переданы при создании мапы
}

// однако здесь можно применить деструктуризацию
for (const [key, value] of mapIteration) {
  console.log(`${key} 8===o ${value}`);
  //   здесь мы можем увидеть, как ключ и значение были получены отдельно и доступны для операций
}

// Мапу можно очень легко преобразовать в массив с помощью спред синтаксиса
const arrayFromMap = [...mapIteration];
console.log(arrayFromMap); // получаем массив массивов

// также с помощью методов мапы keys и values, можно получить список ключей и значений по отдельности
console.log(mapIteration.keys()); // [Map Iterator] { 'new year', 'birthday', 'female day', 'cosmonautics day', 'day of victory' }
console.log(mapIteration.values()); // [Map Iterator] { 31.12, 12.01, 8.03, 12.04, 9.05 }
// При помощи спред синтаксиса из них также можно сделать массивы
const arrayFromMapKeys = [...mapIteration.keys()];
const arrayFromMapValues = [...mapIteration.values()];
console.log(arrayFromMapKeys); // ['new year', 'birthday', 'female day', 'cosmonautics day', 'day of victory']
console.log(arrayFromMapValues); // [ 31.12, 12.01, 8.03, 12.04, 9.05 ]
// Очень удобно. Понять бы только зачем нужны эти мапы
// Суть понятна - ключи и значения любых типов, простая и быстрая работа с ними. Может еще не сталкивался с необходимостью

// В качестве упражнения - вот функция, которая меняет местами ключи и значения в map
const numMap = new Map([
  [1, "one"],
  [2, "two"],
  [3, "three"],
  [4, "four"],
  [5, "five"],
]);

function keysValueSwap(map) {
  return new Map([...map].map((item) => item.reverse()));
}

console.log(keysValueSwap(numMap));
