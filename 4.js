// Foydalanuvchi kiritgan ism va familiyadan qisqartma yasash. 
// Masalan, "Ahmad Rahimov" kiritilsa, "A. Rahimov" chiqariladi.

const shortName = fullName => {
  const arr = fullName.trim().split(" ");
  return arr.length === 2 ? arr[0][0].toUpperCase() + ". " + arr[1] : "Ism familya xato kiritildi..";
};
console.log(shortName("   Barchinoy Yusupova  "))
console.log(shortName("Oybarchin"))  
