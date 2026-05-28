const prompt = require("prompt-sync")();

let p = Number(prompt("Masukan nilai p: "));
let l = Number(prompt("Masukan nilai l: "));

let L = p * l;
let K = 2 * (p + l);

console.log("Luas persegi panjang =",L.toFixed(2));
console.log("Keliling persegi panjang =",K.toFixed(2));