const prompt = require("prompt-sync")();

let a = Number(prompt("Masukan nilai a : "));
let b = Number(prompt("Masukan nilai b : "));
let c = Number(prompt("Masukan nilai c : "));
let t = Number(prompt("Masukan nilai t : "));
let tp = Number(prompt("Masukan nilai tinggi limas : "));

let l = (1 / 2) * a * t;
let k = a + b + c;

let V = (1 / 3) * l * tp;

let ls = (1 / 2) * k * tp;
let L = l + ls;

console.log("Volume limas : ", V.toFixed(2));
console.log("Luas permukaan limas : ", L.toFixed(2));