// index -1 = false , index dimulai dari 0

// METHOD adalah code siap pakai, berfungsi untuk manipulasi data

//STRING METHODS

// Slice
// .slice(startIndex, endIndex)
const description = "Lorem ipsum dolot amet";
console.log(description.slice(0, 5)); // slice index ke-0 sampai ke 4 ---> 'Lorem'
console.log(description.slice(3, 6)); // slice index ke-3 sampai ke 6 ---> 'em '
console.log(description.slice(8, 4)); //output nya kosong karena starIndex tidak boleh lebih dari endIndex
console.log(description.slice(0, 1000)); // outputnya semua kata yang ada variabel

//substring
// .substring(startIndex, endIndex)
const title = "Belajar Pemrograman";
console.log(title.substring(0, 5)); // slice index ke-0 sampai ke -4
console.log(title.substring(5, 0)); // Direverse .substring(0, 5) --> beda dari .slice lebih strice
console.log(title.substring(1000, 0)); // outputnya semuanya

//replace
//.replace (findText, newText)
const desc = "Belajar pemrograman Javascript dan Javascript";
console.log(desc.replace("Javascript", "Typescript")); // yang direplace hanya kata pertama aja tidak ke 2 nya kecuali menggunakan .replaceall

//ToUpperCase & ToLowerCase
// .toUpperCase -> Mengkonversi  menjadi huruf besar
// .tolowerCase -> Mengkonversi menjadi huruf kecil

const alphabets = "abcDEF";
console.log(alphabets.toUpperCase());
console.log(alphabets.toLocaleLowerCase());

// IndexOf & LastIndexOf
// .indexOf -> Mencari index suatu data
// .lastIndexOf - Mencari index suatu data

const characters = "Purwadhika Digital School";
console.log(characters.indexOf("a")); // index huruf a pertama yang di ambil
console.log(characters.lastIndexOf('a')) // index huruf a terakhir yang di ambil


//sear