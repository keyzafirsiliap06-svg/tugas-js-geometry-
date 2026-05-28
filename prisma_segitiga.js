const prompt = require("prompt-sync")();

let a = Number(prompt("Masukan nilai a : "));
let b = Number(prompt("Masukan nilai b : "));
let c = Number(prompt("Masukan nilai c : "));
let t = Number(prompt("Masukan nilai t : "));
let tp = Number(prompt("Masukan nilai tp : "));

let l = (1 / 2) * a * t;
let k = a + b + c;

let V = l * tp;
let L = (2 * l) + k * tp;

console.log("Volume prisma segitiga : ", V.toFixed(2));
console.log("Luas permukaan prisma segitiga : ", L.toFixed(2));