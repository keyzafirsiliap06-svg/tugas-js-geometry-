const prompt = require("prompt-sync")();

let x = Number(prompt("masukan nilai x:"));
let y = Number(prompt("Masukan nilai y:"));
let z = Number(prompt("Masukan nilai z:"));

let k = x + y - z;
let j = (x * y) - (z + x);

console.log("Nilai k=",k);
console.log("Nilai j=",j);