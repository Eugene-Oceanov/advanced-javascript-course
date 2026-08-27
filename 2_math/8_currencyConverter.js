"use strict";

function currencyConverter(sum, originalCurrency, targetCurrency) {
  const currencies = [
    { name: "USD", value: 1 },
    { name: "RUB", value: 1 / 80 },
    { name: "EUR", value: 1.2 },
  ];
  const original = currencies.find((item) => item.name === originalCurrency);
  const target = currencies.find((item) => item.name === targetCurrency);
  if (!original || !target) return "Invalid currency";
  const result = (sum * original.value) / target.value;
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: target.name,
  }).format(result);
}

console.log(currencyConverter(100, "RUB", "USD")); // 1,25 $
console.log(currencyConverter(100, "USD", "RUB")); // 8 000,00 ₽
console.log(currencyConverter(100, "USD", "EUR")); // 83,33 €
console.log(currencyConverter(100, "EUR", "USD")); // 120,00 $
console.log(currencyConverter(100, "EUR", "RUB")); // 9 600,00 ₽
console.log(currencyConverter(100, "TNG", "RUB")); // Invalid currency
console.log(currencyConverter(100, "RUB", "TNG")); // Invalid currency
