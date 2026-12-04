const randomNumber = 9;
const checkaBilangan = randomNumber % 2;

// 1. GANJIL GENAP
switch (checkaBilangan) {
  case 0:
    console.log("genap");
  case 1:
    console.log("ganjil");
}

// // 2. BILANGAN PRIMA

let prima = 8;

if (prima == 2 || prima == 3 || prima == 5) {
  console.log("bilangan prima");
} else if (prima % 2 == 0 || prima % 3 == 0 || prima % 5 == 0) {
  console.log("bukan bilangan prima");
} else {
  console.log("bilangan prima");
}

//3. PENJUMLAHAN

let hitung = 5;
let jumlah = 0;
for (let i = 0; i <= hitung; i++) {
  jumlah += i;
  console.log(jumlah);
}

// 4. FACKTORIAL

// for (let i = fatorial; i >= 0; i--) {
//   fatorial *= i;
//   console.log(fatorial, "ini", i);
// }

let fatorial = 4;
let i = fatorial;
let x = fatorial;
do {
  i--;
  console.log(fatorial, "X", i);
  fatorial *= i;
  console.log("=", fatorial);
} while (i >= 2);

//5.FIBONACI
// let tambah = 0;
// let jumlahSebelumnya;
// let jumlahSetelahnya;
