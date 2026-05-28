const prompt = require("prompt-sync")();

let d1 = Number(prompt("Masukan nilai d1: "));
let d2 = Number(prompt("Masukan nilai d2: "));
let s = Number(prompt("Masukan nilai s: "));

let L = (1 / 2) * d1 * d2;
let K = 4 * s;

console.log("Luas belah ketupat: ", L.toFixed(2));
console.log("Keliling belah ketupat: ", K.toFixed(2));
