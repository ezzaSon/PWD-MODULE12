// FUNCTION : wadah menampug kode --> variabel menampung data

//Function Declaration
function greeting() {
  console.log("hello Word!");
}

//Function  Expression
const welcome = function () {
  // --> pakai anonymous function
  console.log("welcome!");
};

// Function Arrow
const printOut = () => {
  console.log("HELLOW");
};

printOut(); // function wajib di panggil terlebih dahulu agar program code nya berjalan
greeting();
welcome();

// Funvtion with params -- >> agar bisa berbeda2 output dan bisa memanggil function lain atau variabel dari tempat lain
function Greeting(name, program) {
  console.log(`hellow ${name} , program ${program}`);
}

// arrow funtion with params

const printUser = (username, email) => {
  console.log(`hello ${username}, email: ${email}`);
};

// Function Scope (Function with Return)

function PrintData() {
  const fullName = "Defryan";
  const address = "BSD";
  return [fullName, address]; // -> jangan return fullName , address karena yang akan di return akan address aja
}

const newFullName = PrintData();
console.log(newFullName[0]); // Defryan
console.log(newFullName[2]); // BSD

// bisa juga gunakan
// Destructuring Array -->> sudah otomatis di pecah olah javascript , ini model array , bisa juga yang model objeck menggunakan {x, y}

const [x, y] = PrintData();
console.log(x); // Defryan
console.log(y); // BSD
