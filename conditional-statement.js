// CONDITIONAL STATEMENT

// if

const afe = 20;
if (age >= 17) {
  console.log("you can create an identity card");
  console.log(">>>."); // pakai kurung kurawal jika didalam kurung kurawalkode ada 2 baris
}

if (age >= 17) console.log("you can create an identity card"); // bisa tanpa kurung kurawal jika hanya ada 1 baris

// if else
/*
 syntax :
 if(kondisi){
    block of code
 } else {
    Block of code
    }
  
 */

const totalPrice = 100000;
const paymentCustomer = 50000;

if (paymentCustomer > totalPrice) {
  console.log("payment sukses");
} else {
  console.log("payment failed");
}

// nested if (if bersarang)

/* 
syntax : 
if(kondisi){
    block of code
} if else {
    block of code
} if else {
    block of code
}...{
}else {   ---> defaultnya 
    block of code 
    }

*/

const examScore = 50;

if (examScore >= 90) {
  console.log("Grade A");
} else if (examScore > 80) {
  console.log("Grade B");
} else if (examScore >= 70) {
  console.log("grade C");
} else {
  console.log("grade D");
}

// switch case --> untuk value yang sudah fix

switch (grade) {
  case "A":
    console.log("MANTAP");
    break;
  case "B":
    console.log("bagus");
    break;
  case "C":
    console.log("LUMAYAN");
    break;
  case "D":
    console.log("RENDAH");
    break;
}
