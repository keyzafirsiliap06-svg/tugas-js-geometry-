const prompt = require("prompt-sync")();

let r = Number(prompt("Masukan nilai r: "));

let L = Math.PI * r * r;
let K = 2 * Math.PI * r;

console.log("Luas lingkaran: ", L.toFixed(2));
console.log("Keliling lingkaran: ",K.toFixed(2));
