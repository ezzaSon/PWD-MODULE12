//COMPARISON OPERATOR
// ===
// ===
// !=
// !==
// >
// >=
// <
// <=

// == MEMBANDINGKAN NILAINYA SAJA VS === MEMBANDINGKAN NILAI DAN TIPE DATA

console.log("abc" == "abc");
console.log(123 == "123");
console.log(123 === "123"); //false

// != vs !==

console.log("abc" != "abc"); // false
console.log(123 !== "123"); // true
console.log("Purwadhika" == "purwadhika"); // false karena case sensitive

console.log(null == undefined); // true karena sama sama kosong
console.log(null === undefined); // false karena sudah beda tipe data
