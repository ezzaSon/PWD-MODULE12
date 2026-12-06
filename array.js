// ARRAY

//DECLARATION --> ada 2 cara untuk deklarasikan  array , array termasuk non primitiv

const alphabets = ["a", "b", "c", "d", "e"];
const randomStr = new Array("x", "y", "z");

//Read Data

const fruits = ["apel", "anggur", "jeruk", "nanas"];
console.log(fruits[1]); // --> anggur
console.log(fruits[3]); // --> nanas
console.log(fruits[100]); // --> undifened

//Update Data
const foods = ["gado-gado", "mie ayam", "ayam geprek"];
foods[2] = "bakmi"; //  index 2 di ubah jadi bakmi --> ayam geprek jadi bakmi
foods[5] = "mie goreng"; // --> mie goreng di taruh di index 5 , jadi akan ada logs empty data pada index 3 dan 4
console.log(foods);

//delete data
const province = ["banten", "jakarta", "jawa barat"];
delete province[0]; // index ke 0 di hapus akan tetapi slot indexnya tidak di hapus , yg hilang hanya datanya saja .. --> hasil index 0 akan empty data
console.log(province);

