// const randomStr = "Belajar WebDev";
// const angka = randomStr.length;
// for (let i = 0; i < angka; i++) {
//   console.log(randomStr[i]);
// }

const randomStr = "belajar";
const findChar = "a";

for (let i = 0; i < randomStr.length; i++) {
  if (randomStr[i] === findChar) {
    console.log(i);
    break;
  }
}
