// ARRAY MERHODS

const numbers = [1, 2, 3, 4, 5];

//.push : menambahkan item baru di index terakhir array
numbers.push(1000);
console.log(numbers); // [1, 2, 3, 4, 5, 1000]; -- akan di tambahkan di paling akhir

//.unshif : menambahkan item baru di index paling awal array
numbers.unshift(0);
console.log(numbers); // [0, 1, 2, 3, 4, 5, 1000]; -- akan di tambahkan di paling awal

const randomarr = ["banten", true, 1000];

// .shift : menghapus item di index paling awal
randomarr.shift();
console.log(randomarr); // -- bantennya terhapus sekaligus containernya , berbeda dengan fungsi delete yang kontainernya tetap ada

//.pop : menghapus item di index paling akhir
randomarr.pop();
console.log(randomarr); // 1000 akan terhapus sekaligus containernya juga

// .splice : menambahkan, merubah , menghapus item di array
//.splice (startIndex , totalDataToDelete, newData, newData, newData, ....)
const fruits = ["nanas", "anggur", "jeruk"];
fruits.splice(0, 2);
console.log(fruits); // maka sisa jeruk , maksudnya hapus 2 data dimulai dari index 0 jadi hanya sisa jeruk

const cars = ["toyota", "daihatsu", "hondah"];
cars.splice(1, 1, "wuling", "jaecoo");
console.log(cars); // --hasilnya  ["toyota", "wuling", "jaecoo", "hondah"]; --> karena daihatsu di hapus dan di timpa saja 2 data tersebut, tidak di taruh di belakang tapi taruh di mulai index di hapus

const vegetables = ["kol", "brokoli", "wortel"];
vegetables.splice(2, 0, "sawi"); // -- > [ 'kol', 'brokoli', 'sawi', 'wortel' ] -> index 2 di timpa oleh sawi jadi wortel geser , kecuali pakai index 3 jadi setelah wortel di taruhnya
console.log(vegetables);

// .concat : menggabungkan 2 array
const nums1 = [1, 2, 2];
const nums2 = [111, 222, 333];
const result = nums1.concat(nums2); // -> nums1.concat(nums2, nums3); --> kalo mau gabungin lebih dari 1 array
console.log(result); // -> [ 1, 2, 2, 111, 222, 333 ]

//.slice
const programsInPurwadhika = ["JCWD", "JCDM", "JCBDA", "JCAI"];
console.log(programsInPurwadhika.slice(0, 3)); // yang di ambil data index 0 - 2 , hanya slice yang berbeda cara ambilnya sebelumnya, 3 adalah batas ambil bukan di ambil juga

//.includes : mengecek suatu data didalam array -> hasilnya BOOLEAN

const students = ["maharani", "adrian", "daffa"];
console.log(students.includes("daffa")); // --Ingat Case sensitif , keterangannya : Apakah di students ada students daffa ?  -> true
