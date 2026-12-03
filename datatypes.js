//PRIMITIVE DATA TYPES
//- STRING
// -- NUMMBER
//-  BOOLEAN
// - UNDEFINED & NULL

// STRING : tipe data yang nilainya diapit dengan '..' / ".." / `..`

let campusName = "purwadhika BSD";
console.log(typeof campusName); // string
let randomString = "123";
console.log(typeof randomString); // sring

//NUMBER
let score = 100;
let discount = 10.5;
console.log(typeof score);
console.log(typeof discount);

//BOOLEAN : tipe data yang berisikan 2 nilai, yaitu true/false

const isGruadted = true;
const isPassed = false;

// UNDEFINED & NULL
let startNumber; // Bisa juga let startNumber = undefined di console sama aja
let endNumber = null; // null adalah nilai yang sengaja di kosongkan

//STRING LITERALS / $

let fullName = "aboy";
let address = "BSD";
let age = 30;

//contoh:

console.log(
  `halo nama saya adalah ${fullName}. rumah saya ada di ${address}, dan umur saya yaitu ${age}`,
);

console.log(
  "halo nama saya adalah" + fullName + "alamat saya adalah " + address,
);
