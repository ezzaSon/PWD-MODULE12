//Number 1

const arr = [12, 5, 23, 18, 4, 45, 32];
let angkaMax = Math.max(...arr);
let angkaMin = Math.min(...arr);
let rataRata = 0;
for (let i = 0; i < arr.length; i++) {
  rataRata += arr[i];
}

console.log(rataRata / arr.length);
console.log(angkaMax, angkaMin);

// Number2
let buah = ["apple", "banana", "cherry", "date"];
let urutanBuah = "";

function pemisah(buah) {
  buah.forEach((buah, idx) => {
    if (idx == buah.length - 1) {
      return console.log((urutanBuah += `Dan ${buah},`));
    } else {
      {
        urutanBuah += `${buah}, `;
      }
    }
  });
}

function minKedua(angka) {
  let urut = angka.sort((a, b) => a - b);
  console.log(urut[1]);
}

let a1 = [1, 2, 3];
let a2 = [3, 2, 1];
function penjumlahan(a1 , a2) {
    let hasil = a1.map((item, idx)=> item + a2[idx])
    return console.log(hasil)
}


// EX 01 -- SOAL 05

let dataArray =  [1, 2, 3, 4]
let newDaa = 8
// let ini = dataArray.push(newDaa)
// console.log(ini)

function soalke5(data, newarray){
    console.log(data)
    console.log(newarray)
    if(data.includes(newarray)){ // --> bisa juga pakai !data.includes(newarray) / data.includes(newarray) === false
        console.log(`data sudah ada`)
    }else{
        data.push(newarray)
        return data
    }
        
    
}

pemisah(buah);
minKedua(arr);
penjumlahan(a1, a2)
console.log(soalke5(dataArray, newDaa))
