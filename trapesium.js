const prompt = require("prompt-sync")();

let t = Number(prompt("Masukan nilai t: "));
let a = Number(prompt("Masukan nilai a: "));
let b = Number(prompt("Masukan nilai b: "));
let c = Number(prompt("Masukan nilai c: "));
let d = Number(prompt("Masukan nilai d: "));

let L = (1 / 2) * (a + b) * t;
let K = a + b + c + d;

console.log("Luas trapesium: ",L.toFixed(2));
console.log("keliling trepesium: ",K.toFixed(2));