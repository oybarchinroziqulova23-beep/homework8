// Foydalanuvchi kiritgan mahsulot narxi va miqdoridan umumiy summasini hisoblash. 
// Agar umumiy summa 100,000 so‘mdan oshsa, 10% chegirma qo‘llaniladi.
 
function countSumma(price,wieght){
    let totalsum=price*wieght
    if(totalsum>100_000){
        return `siz ${totalsum*0.9} so'm to'lov qilishingiz kk(chegirma bn)`
    }
    return `sizda chegirma yo'q to'lov summasi ${totalsum}`   
}
console.log(countSumma(9000,78))
console.log(countSumma(2300,9))