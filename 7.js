// Foydalanuvchi kiritgan so‘m miqdorini dollarga konvertatsiya qilish. Kurs: 1 USD = 12,500 UZS.
const uzsToUsd = amount => {
  if (!Number.isInteger(amount) || amount < 0) {
    return "Faqat musbat butun son kiriting!";
  }
  const rate = 12500;
  const usd = amount / rate;
  return usd.toFixed(2) + " USD";
};
console.log(uzsToUsd(25000))
console.log(uzsToUsd("abc"))