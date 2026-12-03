/**
 VARIABEL  : untuk menyimoan data/informasi
 syntax = var NAMAVARIABEL
 */

var promgramName = "JCWD";
console.log(promgramName);

//RULES pembuatan variabel
//1. Nama variavel tidak boleh ambigu

var streetname = "Bung Karno"; // wajib nama jelas bisa bungkarno bisa nama orang atau bukan

// 2. Nama variabel bisa di tulis dengan format camelCase, PascalCase, snake_case
var studentName;
var studentname;
var student_name;

//studen score module01
var stundentScoreModule01 = 100;
var StundentScoreModule01 = 70;
var stundent_score_module01;
console.log(stundentScoreModule01); // 100 >> sensitif karakter

//3 Nama variabel tidak boleh diawali dengan angka atau spexual karakter (kecuali _ dan $)
var _student; // oke
var $student; // oke
// var 2studentName; // error

//                                       var   x     let     x   const
// nama variabel boleh duplikat ?       YES         NO           NO
// isi variabel bisa diubah ?           YES         YES         NO
// punya aturan scope ?                 NO          YES         YES

const fooballName = "Timnas";

{
  //PATOKAN SCOPE
  const footballName = "Malaysia"; // const tidak bisa duplikat namanya tapi disini ada nama sama boleh karena terhalang oleh scope , berbeda dengan var , karena var adalah global jadi walaupun ada scope masih tetap terbaca dan var bisa duplikat
  console.log(fooballName);
} //PATOKAN SCOPE

console.log(fooballName);

//log yang muncul adalah malaysia dulu karena dari atas kebawah, walaupun didalam scope console.log yg pertama yg dijalankan
