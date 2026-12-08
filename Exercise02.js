// EX02 -- Number 1

let arr = ["3", 1, "string", null, false, undefined, 2];

function penambahan(arr) {
  return arr
    .filter(
      (item) => Number.isFinite(item), // number.isfinite -> artinya hanya ambil angka saja
    )
    .reduce((item, idx) => item + idx, 0); // rumus .reduce((item, idx) => ... , 0) --> 0 adalah modal awal wajib diisi , jika ditulis 100 celengan awalnya 100
}
console.log(penambahan(arr));

// EXS 02 -- NUMBER 03
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let gabungan = arr1.concat(arr2);
console.log(gabungan);

// EX 02 -- Number 04
let arr3 = [1, 2, 2, 2, 3, 3, 4, 5, 5];
let [...gabungkan] = new Set(
  arr3.filter((item, idx) => arr3.indexOf(item) !== idx),
);
console.log(gabungkan);

// EX 02 -- NUMBER 05

let arr4 = [1, 2, 4, 3, 5]; // [1, 2, 6, 7]
let arr5 = [3, 4, 5, 6, 7];

function compare(a, b) {
  let selisih1 = a.filter((item , index) => !b.includes(item));
  let selisih2 = b.filter((item , index) => !a.includes(item));
  return [selisih1, selisih2]
}

console.log(compare(arr4, arr5));
