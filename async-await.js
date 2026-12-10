fetch("https://jsonplaceholder.typicode.com/posts/1").then((res) => {
  if (!res.ok) {
    throw Error(`GAGAL`);
  }  return res.json();
}).then(data => {
    console.log(data)
}).catch(err => {
    console.log('GAGAL DAPAT', err)
})


const carts = ["kaos", "sepatu", "celana"];

function Delete() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length === 0) {
        return reject(`cannot detele datam. Cart already empty`);
      }
      carts.pop();
      return resolve(`delete the item succes`);
    }, 2000);
  });
}

function getItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length > 0) {
        return resolve(carts);
      }
      return reject(`gada udah kosong`);
    }, 1000);
  });
}

async function Main(){
  try{
    const respon1 = await Delete()
    console.log(respon1)
        const respon2 = await Delete()
        console.log(respon2)
        const kerjanjang =await getItem()
        console.log(kerjanjang)
  } catch(err){
    console.log(err)
  }
}

Main()