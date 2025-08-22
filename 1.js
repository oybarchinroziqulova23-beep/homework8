// Foydalanuvchi kiritgan parolning kuchliligi tekshiriladi. 
// Agar parol 8 belgidan uzun bo‘lsa, unda kamida bitta katta harf, 
// bitta kichik harf va bitta raqam bo‘lsa, "Kuchli parol" deb chiqarish; 
// aks holda "Kuchsiz parol" deb chiqarish.

function checkPassword(password) {
    const minLen=password.length >= 8;
    const Upper=/[A-Z]/.test(password);
    const Lower=/[a-z]/.test(password);
    const Number=/[0-9]/.test(password);
    const Symble=/[@$!%*?&]/.test(password);

    if (minLen && Upper && Lower && Number && Symble) {
        return "Parol kuchli ";
    } else {
        return "Parol kuchsiz(kamida 8 ta belgi, katta harf, kichik harf, raqam va maxsus belgi kerak)";
    }
}
console.log(checkPassword("Password1!")); 
console.log(checkPassword("pass12"));
