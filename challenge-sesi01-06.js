// =====================================================
// CHALLENGE MODULE 01 — SESI 01 s/d 06
// Cara main:
// 1. Isi tiap function / class di bawah.
// 2. Jalankan: node challenge-sesi01-06.js
// 3. Tes di bagian bawah otomatis kasih tanda ✅ / ❌.
// Aturan: function harus RETURN hasilnya (bukan console.log),
// dan TIDAK boleh mengubah array/object yang dikirim sebagai argumen.
// Jangan ubah bagian TES di bawah.
// =====================================================

// ---------- CHALLENGE 1 (mudah) — string & loop ----------
// Cek apakah sebuah kata palindrome (dibaca dari depan & belakang sama).
// Huruf besar/kecil dianggap sama.
// isPalindrome("Katak") -> true | isPalindrome("kodok") -> true | isPalindrome("ayam") -> false
function isPalindrome(kata) {
  let kata1 = kata.toLowerCase();
  let n = kata.length - 1;
  let kata2 = "";
  if (kata1[0] !== kata1[n]) {
    return false;
  }

  for (let i = n; i >= 0; i--) {
    kata2 += kata1[i];
  }
  if (kata1 != kata2) {
    return false;
  }
  return true;
}
// ---------- CHALLENGE 2 (mudah) — conditional ----------
// Ubah nilai angka jadi grade:
// 90-100 -> "A" | 80-89 -> "B" | 70-79 -> "C" | 0-69 -> "D"
// di luar 0-100 atau bukan number -> "Nilai tidak valid"
function nilaiKeGrade(nilai) {
  if (typeof nilai === "string" || nilai > 100 || nilai < 0) {
    return "Nilai tidak valid";
  } else if (nilai >= 90) {
    return "A";
  } else if (nilai >= 80) {
    return "B";
  } else if (nilai >= 70) {
    return "C";
  } else {
    return "D";
  }
}

// ---------- CHALLENGE 3 (sedang) — rest parameter & array ----------
// Terima angka sebanyak apa pun (BUKAN array), pisahkan ganjil & genap.
// pisahGanjilGenap(1, 2, 3, 4, 5) -> { ganjil: [1, 3, 5], genap: [2, 4] }
function pisahGanjilGenap(...angka) {
  let tampungAngka = [...angka];
  let ganjil = [];
  let genap = [];
  let l = tampungAngka.forEach((item) => {
    if (item % 2 === 0) {
      genap.push(item);
    } else {
      ganjil.push(item);
    }
  });
  // let p = tampungAngka.forEach((item) => item % 2 === 1);
  return { ganjil, genap };
}

// ---------- CHALLENGE 4 (sedang) — array -> object ----------
// Hitung berapa kali tiap kata muncul.
// hitungKemunculan(["apel", "jeruk", "apel"]) -> { apel: 2, jeruk: 1 }
function hitungKemunculan(daftar) {
  let jumlah = {};
  daftar.forEach((value) => {
    jumlah[value] = (jumlah[value] || 0) + 1;
  });

  return jumlah;
}

// ---------- CHALLENGE 5 (sedang) — closure ----------
// Buat function yang mengembalikan object berisi 3 method:
// tambah() -> nilai +1, kurang() -> nilai -1 (tidak boleh di bawah 0), nilai() -> lihat nilai sekarang
// Variabel hitungannya tidak boleh bisa diakses langsung dari luar.
function buatCounter() {
  // tulis kode lu di sini
}

// ---------- CHALLENGE 6 (sedang+) — array of object + HOF ----------
// Terima array keranjang belanja, kembalikan ringkasannya.
// Hanya barang yang qty-nya > 0 yang dihitung.
// Contoh input:
// [ { nama: "Beras", harga: 15000, qty: 2 },
//   { nama: "Telur", harga: 2000, qty: 10 },
//   { nama: "Gula", harga: 14000, qty: 0 } ]
// Output:
// { total: 50000, termahal: "Beras", daftar: ["Beras x2", "Telur x10"] }
// total    = jumlah (harga * qty)
// termahal = nama barang dengan HARGA satuan paling tinggi (dari yang qty > 0)
function ringkasBelanja(keranjang) {
  // tulis kode lu di sini
}

// ---------- CHALLENGE 7 (boss) — OOP ----------
// Buat 3 class:
//
// class Karyawan
//   - constructor(nama, gajiPokok)
//   - nama      : public
//   - gajiPokok : PRIVATE, hanya bisa dibaca lewat getter `gajiPokok`
//   - setter `gajiPokok` : hanya menerima angka > 0, selain itu diabaikan
//   - method hitungGaji() -> mengembalikan gaji pokok
//   - method info()       -> "<nama> - gaji: <hasil hitungGaji()>"
//   - static `jumlah`     : bertambah 1 setiap ada karyawan baru dibuat (termasuk Manager/Programmer)
//
// class Manager extends Karyawan
//   - constructor(nama, gajiPokok, tunjangan)
//   - hitungGaji() -> gaji pokok + tunjangan   (method overriding)
//
// class Programmer extends Karyawan
//   - constructor(nama, gajiPokok, jamLembur)
//   - hitungGaji() -> gaji pokok + (jamLembur * 50000)
//
// info() TIDAK boleh ditulis ulang di class anak.

// tulis class lu di sini

// =====================================================
// ====== TES — JANGAN DIUBAH ======
// =====================================================
let lulus = 0;
let totalTes = 0;
function cek(nama, fn, harapan) {
  totalTes++;
  let hasil;
  try {
    hasil = fn();
  } catch (err) {
    console.log(`❌ ${nama}\n     error: ${err.message}`);
    return;
  }
  if (JSON.stringify(hasil) === JSON.stringify(harapan)) {
    lulus++;
    console.log(`✅ ${nama}`);
  } else {
    console.log(
      `❌ ${nama}\n     harapan: ${JSON.stringify(harapan)}\n     hasil  : ${JSON.stringify(hasil)}`,
    );
  }
}

console.log("\n=== Challenge 1: isPalindrome ===");
cek("Katak", () => isPalindrome("Katak"), true);
cek("kodok", () => isPalindrome("kodok"), true);
cek("ayam", () => isPalindrome("ayam"), false);
cek("satu huruf", () => isPalindrome("a"), true);

console.log("\n=== Challenge 2: nilaiKeGrade ===");
cek("95", () => nilaiKeGrade(95), "A");
cek("80", () => nilaiKeGrade(80), "B");
cek("79", () => nilaiKeGrade(79), "C");
cek("0", () => nilaiKeGrade(0), "D");
cek("101", () => nilaiKeGrade(101), "Nilai tidak valid");
cek("-5", () => nilaiKeGrade(-5), "Nilai tidak valid");
cek('string "90"', () => nilaiKeGrade("90"), "Nilai tidak valid");

console.log("\n=== Challenge 3: pisahGanjilGenap ===");
cek("1..5", () => pisahGanjilGenap(1, 2, 3, 4, 5), {
  ganjil: [1, 3, 5],
  genap: [2, 4],
});
cek("tanpa argumen", () => pisahGanjilGenap(), { ganjil: [], genap: [] });
cek("genap semua", () => pisahGanjilGenap(10, 20), {
  ganjil: [],
  genap: [10, 20],
});

console.log("\n=== Challenge 4: hitungKemunculan ===");
cek(
  "buah",
  () => hitungKemunculan(["apel", "jeruk", "apel", "mangga", "jeruk", "apel"]),
  { apel: 3, jeruk: 2, mangga: 1 },
);
cek("array kosong", () => hitungKemunculan([]), {});

console.log("\n=== Challenge 5: buatCounter ===");
cek(
  "tambah 3x kurang 1x",
  () => {
    const c = buatCounter();
    c.tambah();
    c.tambah();
    c.tambah();
    c.kurang();
    return c.nilai();
  },
  2,
);
cek(
  "tidak bisa minus",
  () => {
    const c = buatCounter();
    c.kurang();
    c.kurang();
    return c.nilai();
  },
  0,
);
cek(
  "dua counter tidak saling ganggu",
  () => {
    const c1 = buatCounter();
    const c2 = buatCounter();
    c1.tambah();
    c1.tambah();
    c2.tambah();
    return [c1.nilai(), c2.nilai()];
  },
  [2, 1],
);

console.log("\n=== Challenge 6: ringkasBelanja ===");
const keranjang = [
  { nama: "Beras", harga: 15000, qty: 2 },
  { nama: "Telur", harga: 2000, qty: 10 },
  { nama: "Gula", harga: 14000, qty: 0 },
  { nama: "Minyak", harga: 18000, qty: 1 },
];
const salinanKeranjang = JSON.stringify(keranjang);
cek("ringkasan", () => ringkasBelanja(keranjang), {
  total: 68000,
  termahal: "Minyak",
  daftar: ["Beras x2", "Telur x10", "Minyak x1"],
});
cek(
  "array asli tidak berubah",
  () => {
    ringkasBelanja(keranjang);
    return JSON.stringify(keranjang) === salinanKeranjang;
  },
  true,
);

console.log("\n=== Challenge 7: OOP Karyawan ===");
cek(
  "Karyawan.hitungGaji",
  () => new Karyawan("Andi", 5000000).hitungGaji(),
  5000000,
);
cek(
  "Karyawan.info",
  () => new Karyawan("Andi", 5000000).info(),
  "Andi - gaji: 5000000",
);
cek(
  "gajiPokok private (tidak muncul di keys)",
  () => Object.keys(new Karyawan("Andi", 5000000)),
  ["nama"],
);
cek("getter gajiPokok", () => new Karyawan("Andi", 5000000).gajiPokok, 5000000);
cek(
  "setter menolak angka negatif",
  () => {
    const k = new Karyawan("Andi", 5000000);
    k.gajiPokok = -100;
    return k.gajiPokok;
  },
  5000000,
);
cek(
  "setter menerima angka valid",
  () => {
    const k = new Karyawan("Andi", 5000000);
    k.gajiPokok = 6000000;
    return k.gajiPokok;
  },
  6000000,
);
cek(
  "Manager.hitungGaji",
  () => new Manager("Sari", 10000000, 3000000).hitungGaji(),
  13000000,
);
cek(
  "Manager.info (warisan, pakai gaji Manager)",
  () => new Manager("Sari", 10000000, 3000000).info(),
  "Sari - gaji: 13000000",
);
cek(
  "Programmer.hitungGaji",
  () => new Programmer("Ezza", 8000000, 10).hitungGaji(),
  8500000,
);
cek(
  "Manager adalah Karyawan",
  () => new Manager("Sari", 1, 1) instanceof Karyawan,
  true,
);
cek(
  "info tidak ditulis ulang di class anak",
  () =>
    Object.hasOwn(Manager.prototype, "info") ||
    Object.hasOwn(Programmer.prototype, "info"),
  false,
);
cek(
  "static jumlah bertambah",
  () => {
    const awal = Karyawan.jumlah;
    new Karyawan("A", 1);
    new Manager("B", 1, 1);
    new Programmer("C", 1, 1);
    return Karyawan.jumlah - awal;
  },
  3,
);

console.log(`\n===== SKOR: ${lulus} / ${totalTes} =====`);
