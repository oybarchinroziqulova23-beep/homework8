// Foydalanuvchi kiritgan matn va harfdan ushbu harfning matnda nechta ekanligini hisoblash.
function countletter(str,let){
    let cnt=0
    for(let i of str){
        if(i === let){
            cnt++;
        }
    }
    return cnt
}
console.log(countletter("Sendan maktub oldim bo'm-bo'sh bir varoq....","b"))