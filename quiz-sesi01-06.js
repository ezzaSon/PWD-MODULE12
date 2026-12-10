// =====================================================
// QUIZ MODULE 01 — SESI 01 s/d 06
// Aturan main:
// 1. JANGAN dijalankan dulu. Tebak output-nya di kepala.
// 2. Tulis tebakan lu di baris "JAWABAN:".
// 3. Kalau semua sudah diisi, baru jalankan: node quiz-sesi01-06.js
//    lalu bandingkan. Yang salah = bahan belajar, tanya ke mentor "kenapa".
// =====================================================

// ---------- SOAL 1: tipe data & konversi (sesi 01) ----------
console.log("--- Soal 1 ---");
console.log("3" + 3); // '33'
console.log("3" * "3"); // 9
console.log(typeof null); // null
console.log(typeof []); // array
// JAWABAN: 

// ---------- SOAL 2: prefix vs postfix (sesi 01) ----------
console.log("--- Soal 2 ---");
let a = 5;
let b = a++; // 6
let c = ++a; // 6
console.log(a, b, c);
// JAWABAN:

// ---------- SOAL 3: hoisting (sesi 01) ----------
console.log("--- Soal 3 ---");
console.log(nama);
var nama = "Ezza";
// Pertanyaan tambahan: kalau `var` diganti `let`, apa yang terjadi?
// JAWABAN: error , karena belum di declarasikan sebelum console log

// ---------- SOAL 4: truthy / falsy (sesi 03) ----------
console.log("--- Soal 4 ---");
console.log(Boolean("0")); // false
console.log(Boolean("")); // false
console.log(Boolean([])); // true
console.log(Boolean(0)); // true
console.log(Boolean(" ")); // false
// JAWABAN:

// ---------- SOAL 5: short-circuit & ternary (sesi 03) ----------
console.log("--- Soal 5 ---");
const stok = 0;
console.log(stok || "habis"); // true
console.log(stok && "ada"); // true
console.log(stok > 0 ? "ready" : "kosong"); // 'kosong'
// JAWABAN:

// ---------- SOAL 6: break & continue (sesi 03) ----------
console.log("--- Soal 6 ---");
let hasilLoop = "";
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  if (i > 7) break;
  hasilLoop += i;
}
console.log(hasilLoop); // 3 , karena hanya memenuhi syarat 1 , 3 dan 5

// ---------- SOAL 7: while vs do...while (sesi 03) ----------
console.log("--- Soal 7 ---");
let x = 10;
let hitungWhile = 0;
let hitungDoWhile = 0;
while (x < 10) {
  hitungWhile++;
}
do {
  hitungDoWhile++;
} while (x < 10);
console.log(hitungWhile, hitungDoWhile); // 0, 1
// JAWABAN:

// ---------- SOAL 8: sort (sesi 04) ----------
console.log("--- Soal 8 ---");
console.log([10, 9, 1, 100, 25].sort());
// Pertanyaan tambahan: gimana cara benerinnya biar urut secara angka?
// JAWABAN: bukankah ini udah bener ?

// ---------- SOAL 9: map / filter / reduce (sesi 04) ----------
console.log("--- Soal 9 ---");
const angka = [1, 2, 3, 4, 5, 6];
const hasil9 = angka
  .filter((n) => n % 2 === 0)
  .map((n) => n * 10)
  .reduce((total, n) => total + n, 5);
console.log(hasil9);
// JAWABAN: 125

// ---------- SOAL 10: forEach vs map (sesi 04) ----------
console.log("--- Soal 10 ---");
const dariForEach = [1, 2, 3].forEach((n) => n * 2);
const dariMap = [1, 2, 3].map((n) => n * 2);
console.log(dariForEach, dariMap); // [2, 4, 6] , [2, 4, 6]
// JAWABAN:

// ---------- SOAL 11: closure (sesi 04) ---------- // closure itu apa AI ?
console.log("--- Soal 11 ---");
function buatPengali(pengali) {
  return function (n) {
    return n * pengali;
  };
}
const kaliTiga = buatPengali(3);
const kaliLima = buatPengali(5);
console.log(kaliTiga(4), kaliLima(4));
// JAWABAN: // error karena tidak ada declarasi atau memang tidak bisa

// ---------- SOAL 12: reference vs value (sesi 06) ----------
console.log("--- Soal 12 ---");
const buah1 = ["apel", "jeruk"];
const buah2 = buah1;
const buah3 = [...buah1];
buah2.push("mangga");
buah3.push("anggur");
console.log(buah1.length, buah2.length, buah3.length); // 3 , 3 , 3
console.log(buah1 === buah2, buah1 === buah3); // true , false
// JAWABAN:

// ---------- SOAL 13: const + object (sesi 06) ----------
console.log("--- Soal 13 ---");
const user = { nama: "Ezza", umur: 20 };
user.umur = 21;
user.kota = "Jakarta";
console.log(user);
// Pertanyaan tambahan: kenapa ini TIDAK error padahal pakai const?
// JAWABAN: karena object bisa di buat ulang, kecuali di privat baru gabisa

// ---------- SOAL 14: destructuring & optional chaining (sesi 06) ----------
console.log("--- Soal 14 ---");
const siswa = { fullName: "Budi", alamat: { kota: "Bogor" } };
const { fullName, umur = 17 } = siswa;
const [pertama, , ketiga] = ["a", "b", "c"];
console.log(fullName, umur, pertama, ketiga); // 'Budi', 17, 'a', 'b'
console.log(siswa.alamat?.kota, siswa.sekolah?.nama); // "bogor", 
// JAWABAN:

// ---------- SOAL 15: this — method biasa vs arrow (sesi 04 & 06) ----------
console.log("--- Soal 15 ---");
const kucing = {
  nama: "Oyen",
  suaraBiasa() {
    return `${this.nama} meong`;
  },
  suaraArrow: () => {
    return `${this?.nama} meong`;
  },
};
console.log(kucing.suaraBiasa()); // Oyen meong
console.log(kucing.suaraArrow()); // Oyen meong
// JAWABAN:

// ---------- SOAL 16: class, inheritance, overriding (sesi 06) ---------- // jelaskan maksud dari  inheritance, overriding AI ?
console.log("--- Soal 16 ---");
class Hewan {
  constructor(nama) {
    this.nama = nama;
  }
  bersuara() {
    return `${this.nama} bersuara`;
  }
  info() {
    return `Ini ${this.nama}`;
  }
}
class Anjing extends Hewan {
  bersuara() {
    return `${this.nama} guk guk`;
  }
}
const doggy = new Anjing("Bleki"); // gada panggilan pakai super() ? salah ya harusnya
console.log(doggy.bersuara()); // error
console.log(doggy.info()); // error
console.log(doggy instanceof Hewan, doggy instanceof Anjing); // duh ini gua belum pejari coba jelaskan nnti bisa buat soal selanjutnya
// JAWABAN:

// ---------- SOAL 17: private field & getter (sesi 06) ----------
console.log("--- Soal 17 ---");
class Dompet {
  #saldo = 0;
  constructor(saldoAwal) {
    this.#saldo = saldoAwal;
  }
  get saldo() {
    return this.#saldo;
  }
}
const dompet = new Dompet(50000);
try {
  dompet.saldo = 999999;
} catch (err) {
  console.log("Error:", err.message);
}
console.log(dompet.saldo); // 999999 --> ini kalau gak salah ngebuat object baru ya 
console.log(Object.keys(dompet)); // ini apa nih maksudnya belum di jelasin gua soal Object.key nnti lu jelaskan bisa ke soal selanjutnya..
// JAWABAN:

// ---------- SOAL TEORI (jawab pakai kata-kata sendiri) ----------
// T1. Apa bedanya var, let, dan const?
// JAWABAN: var bisa di ubah dan tidak memiliki scope bisa di panggil sebelum di declarasikan, let bisa di ubah tapi tidak bisa dipanggil sebelum di declarasikan , const nilainya tidak bisa diubah dan memiliki scope
//
// T2. Apa bedanya parameter dan argument?
// JAWABAN: parameter itu nilai yang dimasukkan didalam function , sedangkan argument itu kalo gasalah function yg dimasukkan didalam parameter 
//
// T3. Kapan lu pakai `for...of` dan kapan `for...in`?
// JAWABAN: for..of itu untuk array , sedangkan for..in itu untuk object
//
// T4. Sebutkan 4 pilar OOP, dan jelaskan Encapsulation pakai contoh sehari-hari.
// JAWABAN: 4 pilar OOP itu apa gua belum dijelasin coba lu kasih tau bisa buat next quiz , kalo encapsulation itu seperti ruang rahasia tidak terlihat dari depan, dan cara aksesnya harus menggunakan cara khusus
//
// T5. Kenapa di constructor class anak, `super()` wajib dipanggil sebelum pakai `this`?
// JAWABAN: karena itu ada default objectnya 
//
// T6. Urutan perintah git dari file baru sampai naik ke GitHub?
// JAWABAN: git init , git add . , git commit -m "nama" , git push origin master . kalo mau buat git checkout -b namabaru


// jadi memang bab gua sudah sampai kesitu tapi ada beberapa ilmu yang harus gua expolre sendiri jadi gua butuh bantuan lu agar gua lebih explore lagi tentang apa yang gua belum tahu atau di pelajari di kelas gua agar gua lebih paham 