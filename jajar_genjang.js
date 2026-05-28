const prompt = require("prompt-sync")();

let t = Number(prompt("Masukan nilai t: "));
let a = Number(prompt("Masukan nilai a: "));
let b = Number(prompt("Masukan nilai b: "));

let L = a * t;
let K = 2 * (a + b);

console.log("Luas Jajar Genjang: ",L.toFixed(2));
console.log("Keliling Jajar Genjang: ",K.toFixed(2));
