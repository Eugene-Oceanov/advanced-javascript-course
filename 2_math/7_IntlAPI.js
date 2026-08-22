"use strict";

console.log(23000); // 23000. В рабочих проектах числа обычно не выводятся сами по себе. Это может быть валюта, градусы или что угодно, к тому же в разных регионах числа записываются по разному.

const rubOptions = {
  // обьект с опциями форматирования
  style: "currency", // style это стиль форматирования. В данном случае валюта
  currency: "RUB", // какая конкретно валюта
};

const usdOptions = {
  style: "currency",
  currency: "USD",
  useGrouping: false, // данный параметр применяется в случае, если разделение на разряды не нужно.
};

const decimalOptions = {
  style: "decimal", // Данный стиль применяется для разделения разрядов
};

const percentOptions = {
  style: "percent", // Стиль для записи процентов
};

const unitOptions = {
  style: "unit",
  unit: "celsius", // так выглядит стиль для записи градусов по Цельсию
};

console.log(new Intl.NumberFormat("ru-RU", rubOptions).format(23000)); // 23 000,00 ₽. Такая запись интернационализации числа. В данном случае приводим запись числа в рублях по русским стандартам.
console.log(new Intl.NumberFormat("en-US", rubOptions).format(23000)); // RUB 23,000.00. Американский вариант записи
console.log(new Intl.NumberFormat("ar-SY", rubOptions).format(23000)); // ٢٣٬٠٠٠٫٠٠ RUB. Сирийский вариант записи
// Последовательность записи: создаем запись через функцию конструктор, выбираем что форматировать нужно число (NumberFormat), в эту функцию передаем первым аргументом регион, под который нужно форматировать число, и объект с опциями (он выше), и далее указываем число, которое нужно форматировать.

console.log(new Intl.NumberFormat("en-US", usdOptions).format(23000)); // $23000.00. Здесь применен параметр неразделения на разряды

console.log(new Intl.NumberFormat("en-EN", decimalOptions).format(23000)); // 23,000. Английский вариант разделения разрядов запятой

console.log(new Intl.NumberFormat("ru-RU", percentOptions).format(0.11)); // 11 %

console.log(new Intl.NumberFormat("ru-RU", unitOptions).format(42)); // 42 °C

// Все эти записи опций можно, при необходимости, почитать в документации.
