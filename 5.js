// Foydalanuvchi kiritgan daqiqa miqdorini soat va daqiqaga ajratib chiqarish. 
// Masalan, 135 daqiqa kiritilsa, "2 soat 15 daqiqa" deb chiqariladi.
 
function time(min){
    return `${Math.floor(min/60)} soat ${min-Math.floor(min/60)*60} daqiqa`
}
console.log(time(135))
console.log(time(56))