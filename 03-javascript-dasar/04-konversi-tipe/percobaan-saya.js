// data 12 bertipe string dan bila di operasikan dengan 3 bertipe number maka hasilnya adalah 123
const rawQuantity = "12";
console.log(rawQuantity + 3);

// data 12 bertipe string di konversi menjadi number sehingga bila di operasikan dengan 3 bertipe number maka hasilnya adalah 15
console.log(Number(rawQuantity) + 3);

// data beras bertipe string di konversi menjadi number sehingga bila dioperasikan dengan 3 bertipe number maka hasilnya adalah NaN
console.log(Number.isNaN(Number("beras")));