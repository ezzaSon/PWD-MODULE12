//menghitung luas persegi panjang

const panjang = 5;
const lebar = 3;
const luas = panjang * lebar;
console.log(`luas persegi panjang adalah: ${luas}`);

//Menghitung keliling persegi panjang
const keliling = (panjang + lebar) * 2;
console.log(`keliling persegi panjang adalah ${keliling}`);

//Menghitung diameter lingkaran
const jarijari = 5;
const diameter = jarijari * 2;
console.log(diameter);

//Menghitung keliling
const kelilinglingkaran = 2 * Math.PI * jarijari;
console.log(kelilinglingkaran);

//Menghitung luas lingkaran
const luasLingkarang = Math.PI * jarijari ** 2;
console.log(luasLingkarang);

//Menghitung sudut segitiga
const a = 80;
const b = 65;
const sudut = 180 - (a + b);
console.log(sudut);

//konversi hari ke tahun
const hari = 366;
const Tahun = hari / 365;
const sisaTahun = hari % 365;
const bulan = sisaTahun / 30;
const sisaHari = sisaTahun % 30;

console.log(
  `Total tahun adalah ${Math.floor(Tahun)} Tahun, ${Math.floor(bulan)} bulan, ${sisaHari} Hari `,
);

//Menghitung selisih

const tanggal1 = new Date("2022-01-20");
const tanggal2 = new Date("2022-01-22");
const selisihMilidetik = Math.abs(tanggal2 - tanggal1);

const selisihHari = Math.floor(selisihMilidetik / (1000 * 60 * 60 * 24));

console.log(`selisih hari adalah ${selisihHari} hari`)
