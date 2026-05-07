//intervals

//setTimeout => bu biror vazifani kechiktirib bajarish uchun ishlatiladi. Masalan, 5 soniyadan keyin biror xabarni
 //chiqarish uchun setTimeout funksiyasidan foydalanish mumkin.

 //setInterval => bu biror vazifani ma'lum bir interval bilan takrorlash uchun ishlatiladi. Masalan, har 2 soniyada
 // biror xabarni.


 // 1 sekund = 1000 ms

 // let timer = setTimeout(function() {
 //     console.log("Bu xabar 2 soniyadan keyin chiqadi");
 // }, 2000);

// let interval = setInterval(function() {
//     console.log("Bu xabar har 2 soniyada chiqadi");
// }, 2000);

//clearTimeou(timer); //bu setTikerout ni toxtatish uchun ishlatiladi
//clearInterval(interval); //bu setInterval ni toxtatish uchun ishlatiladi

//let count = 0;
//let interval = setInterval(() => {
  //  count++;
    //console.log(Bu xabar ${count} sekunddan keyin chiqadi);
    //if (count >= 5) {
    //    clearInterval(interval); //count 5 ga yetganda intervalni toxtatish
    //}
//}, 1000)





//SEKUNDAMER

function updateClock() {
    const now = new Date();
    
    let h = now.getHours().toString().padStart(2, '0');
    let m = now.getMinutes().toString().padStart(2, '0');
    let s = now.getSeconds().toString().padStart(2, '0');

    document.getElementById('hours').innerText = h;
    document.getElementById('minutes').innerText = m;
    document.getElementById('seconds').innerText = s;
}

updateClock();

setInterval(updateClock, 2000);