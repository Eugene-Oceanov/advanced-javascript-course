// weakmap - это отдельная структура данных, мало используется и недооценена, хотя вещь интересная.
// Как пример, позволяет здорово реализовывать кэш.
// const map1 = new WeakMap();
// map1.set(1, "one");
// console.log(map1); // TypeError: Invalid value used as weak map key
// Ошибка здесь потому, что weakmap может принимать в качестве ключа ТОЛЬКО объект или массив.
// Если выражаться точнее, ключами могут быть только сложные типы, которые хранятся в памяти по ключу.

const map = new WeakMap();
let obj1 = { one: 1 };
map.set(obj1, "one");
console.log(map); // WeakMap { <items unknown> }
console.log(map.get(obj1)); // one
console.log(map.has(obj1)); // true
console.log(map.delete(obj1)); // true

// Главное отличие от map в том, что как только проходит сборщик мусора и удаляет объект, являющийся ключом,
// он удаляется и из weakmap.

obj1 = null;
console.log(map.has(obj1)); // false

// Самое частое использование weakmap - это кэш

// Есть еще Weakset, также принимаются только объекты и также удаляются
// Что то я ничего не понял с этим кэшированием. Спать хочу. Или поиграю в Factorio
