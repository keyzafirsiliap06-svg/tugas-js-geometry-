const prompt = require("prompt-sync")();

let t = Number(prompt("Masukan nilai t: "));
let a = Number(prompt("Masukan nilai a: "));
let b = Number(prompt("Masukan nilai b: "));
let c = Number(prompt("Masukan nilai c: "));

let L = (1 / 2) * a * t;
let K = a + b + c;

console.log("Luas segitiga: ",L.toFixed(2));
console.log("Keliling segitiga: ",K.toFixed(2));