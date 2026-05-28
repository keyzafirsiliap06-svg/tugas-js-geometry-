const prompt = require("prompt-sync")();

let s = Number(prompt("Masukan nilai s: ")); 

let L = s * s;
let K = 4 * s;

console.log("Luas persegi : ",L.toFixed(2));
console.log("Keliling persegi : ",K.toFixed(2));