// Foydalanuvchi kiritgan matndagi barcha raqamlarni yulduzcha (*) belgisi bilan almashtirish.
function replaceDigits(text) {
  return text.replace(/\d/g, '*');
}
console.log(replaceDigits("Salom123Duny0"))
