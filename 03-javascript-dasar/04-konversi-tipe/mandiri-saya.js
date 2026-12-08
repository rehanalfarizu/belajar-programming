// data 18 bertipe string dan bila dioperasikan dengan 3 bertipe number maka hasilnya adalah 183
const rawQuantity = "18";
// data 18 bertipe string di konversi menjadi number sehingga bila dioperasikan dengan 3 bertipe number maka hasilnya adalah 21
console.log(rawQuantity + 2);
// data beras bertipe string di konversi menjadi number sehingga bila dioperasikan dengan 3 bertipe number maka hasilnya adalah NaN
console.log(Number(rawQuantity) + 2);
console.log(Number.isNaN(Number("kopi")));
