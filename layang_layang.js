const prompt = require("prompt-sync")();

let d1 = Number(prompt("Masukkan nilai d1: "));
let d2 = Number(prompt("Masukkan nilai d2: "));
let p = Number(prompt("Masukkan nilai p: "));
let q = Number(prompt("Masukkan nilai q: "));

let L = (1 / 2) * d1 * d2;
let K = 2 * (p + q);

console.log("Luas layang-layang:", L.toFixed(2));
console.log("Keliling layang-layang:", K.toFixed(2));