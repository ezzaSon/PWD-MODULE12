// EX 03 -- NUMBER 1
let arr = [1, [], undefined, {}, "string", {}, []];
let primitif = arr.filter((item)=> typeof item !== 'object')

console.log(primitif)

// // EX 03 -- NUMBER 3
// let player1 = ['batu', 'gunting', 'kertas']
// let player2 = ['batu', 'gunting', 'kertas']

// function game(p1, p2){
//     let main1 = p1[Math.random]
//     let main2 = p2[Math.random]
//     if(p1.indexOf(main1) > p2.indexOf(main2) ){
//         console.log(`kamu menang pelayer 1`)
//     }else(
//         console.log(`kamu menang pelayer 2`)
//     )
// }

// game(player1, player2)