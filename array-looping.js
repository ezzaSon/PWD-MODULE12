// LOOPING PADA ARRAY

const fruits = ["anggur", "jeruk", "nanas"];
for (let i = 0; i < fruits.length; i++) {
  console.log(i); // -> bisa mendapatkan index
  console.log(fruits[i]); // fruits[0] -- > fruits[1] ....
}

// for ... of --> sama seperti cara manual di atas -> tidak menghasilkan array baru --> tidak bisa mendapatkan index
const drinks = ["es teh", "air mineral", "es teller"];
for (let item of drinks) {
  console.log(item); // --> hasilnya sama kaya for biasa di atas cara ini di persingkat
}

const numbers = [100, 50, 10];
// .forEach
numbers.forEach((item, idx) => {
  console.log(item); //  hasilnya akan 1 per 1 di teminal dan bisa dapatkan index di parameter idx
  console.log(idx);
});

//.map --> berbeda dengan forEach , map bisa di simpan di variabel baru dan mendapatkan array baru
const newNumbers = numbers.map((item, index) => {
  return item * 2;
});
console.log(newNumbers); // --> hasil setelah di kali 2 menjadi array baru [ 200, 100, 20 ]

// .filter  ->> bisa menghasilkan array baru
const alphabets = ["a", "b", "c", "d", "f,", "a"];
const filterAlphabets = alphabets.filter((item, index) => {
  if (item === "a") return index;
});
const hasil = alphabets.filter((item) => item === "a");

console.log(hasil);
console.log(filterAlphabets);

// kasus nyata filter

const produk = [
  { nama: "Baju", stok: 5 },
  { nama: "Celana", stok: 0 },
  { nama: "Topi", stok: 2 },
];

const tersedia = produk.filter((item) => item.stok > 0);

console.log(tersedia);
// [{ nama: "Baju", stok: 5 }, { nama: "Topi", stok: 2 }]

/*

const hasilBaru = arrayAsli.filter((item, index, array) => {
  return kondisi_true_atau_false;
});


*/
