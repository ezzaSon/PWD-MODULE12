// CALLBACK -->    callback adalah function yang di jadikan argumen

// Inderect callback 
function Sum(num1, num2, cb){
    return cb(num1+num2)
}

function Output(result){
    return result
}

console.log(Sum(3, 8, Output))



//Derect callback

function Jumlah(num1, num2, cb){
    return cb(num1 + num2)
}

console.log(Jumlah(3, 5, function(result){
    return result
}))

// Callback arrow function

console.log(Jumlah(3, 5, (result)=>{
    return result
}))
