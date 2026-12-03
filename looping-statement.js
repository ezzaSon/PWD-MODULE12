// FOR LOOP

/*

    Syntax:
    for(first condition; condition; exit way){
    Block of code/task
    }

*/

for (let i = 0; i < 3; i++) {
  // alur -> kondisi pertama -> cek kondisi true / false -> eksekusi -> exit way --> balik ke kondisi yg sudah di tambah exit way
  console.log(i); // 0 ---> 1 ---> 2 --> stop
}

// DO WHILE  -- > eksekusi terlebih dahulu (do)
/*
     syntax:
     do{
     block of code
     } while(condition)
*/

let i = 0;
do {
  i++;
  console.log("masuk", i);
} while (i < 0);

// WHILE LOOP  -> sama kaya for
/*
    Syntax :
    while(condition){
    block of code/task
    }

*/

let j = 1;
while (j < 5) {
  console.log("hello word", j);
  j++;
}

//BREAK : MENGHENTIKAN LOOPING
//CONTINUE : MELEWATI 1X LOOPING

//BREAK
for (let i = 5; i <= 10; i++) {
  console.log(i); // 5 -> 6 -> 7
  if (i === 7) break;
}

// CONTINUE
for (let i = 5; i < +10; i++) {
  if (i === 7) continue; // 7 nya di lewatin
  console.log(i);
}
