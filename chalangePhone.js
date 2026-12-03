// membuat output menjadi string dan 3 digit angka terakhir berubah menjadi bintang2 tanpa menghilangkan angka di awalnya

//  Step-01 Mendeklarasikan
let phoneNumber = 6287822114455; // inputnya adalah number

// Step-02 Konversi ke string
const phoneNumberToString = phoneNumber.toString(); // ubah ke string karena outputnya string

//Step-03 Ambil digit phone number yang ingin ditampilkan
const showPhoneNumber = phoneNumberToString.slice(
  0,
  phoneNumberToString.length - 3,
); // slice dan .length adalah methods string jadi ubah ke string dulu , fungsi ini bertugas menyelamatkan angka yang akan di tampilkan

console.log(`${showPhoneNumber}***`);
