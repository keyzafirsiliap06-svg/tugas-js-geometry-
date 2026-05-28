const prompt = require("prompt-sync")();

let r = Number(prompt("Masukan nilai r : "));
let t = Number(prompt("Masukan nilai t : "));

let V = Math.PI * r * r * t;
let L = 2 * Math.PI * r * (r + t);

console.log("Volume tabung : ", V.toFixed(2));
console.log("Luas permukaan tabung : ", L.toFixed(2));