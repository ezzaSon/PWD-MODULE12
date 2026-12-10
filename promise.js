// Promise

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

Delete()
  .then((res) => {
    console.log(`dari then`, res);
    return getItem();
  })
  .then((res) => {
    console.log(` dari get item `,res);
  })
  .catch((err) => {
    console.log(err);
  });
