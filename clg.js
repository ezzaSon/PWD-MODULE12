// const Belanja = 90000;
// const defaultDiskon = 200000;
// const isMember = false;
// const diskon5persen = Belanja * (5 / 100);
// const diskon3persen = Belanja * (3 / 100);

// if (Belanja >= defaultDiskon && isMember) {
//   const bayar = Belanja - diskon5persen;
//   console.log(`anda mendapat potongan 5%, silahkan bayar : ${bayar}`);
// } else if (Belanja >= defaultDiskon && !isMember) {
//   const bayar = Belanja - diskon3persen;
//   console.log(`anda mendapat potongan 3%, silahkan bayar : ${bayar}`);
// } else {
//   console.log(`anda harus membayar sebesar ${Belanja}`);
// }

/*
 Buat program quntuk menghitung total belanja customer dengan ketentuan:
 1.Apabila total belanja >= 200.000 dan memiliki member -> Akan mendapatkan diskon sebesar 5%
 2.Apabila total belanja >= 200.000 dan tidak memiliki member -> Akan mendapatkan diskon sebesar 3%
 3.Apabila total belanja < 200.000 dan (member/non member) -> tidak mendapatkan diskon

*/
const totalPrice = 210000;
const isMember = true;
const minPurchase = 200000;
let discount = 0;
let deduction = 0;
let totalPayment = 0;

if(totalPrice >= minPurchase && isMember === true){
    discount = 0.05
    deduction = totalPrice * discount
    totalPayment= totalPrice - deduction
}else if (totalPrice >= minPurchase && isMember === false){
    discount = 0.03
    deduction = totalPrice * discount
    totalPayment= totalPrice - deduction    
}else {
    discount = 0
    deduction = totalPrice * discount
    totalPayment= totalPrice - deduction    

}

console.log(`
    Total Belanja: ${totalPrice} \n
    Diskon : ${discount} \n
    Total Bayar : ${totalPayment} \n
    `)
