const prompt = require("prompt-sync")();

let r = Number(prompt("Masukan nilai r : "));

let V = (4 / 3) * Math.PI * r * r * r;
let L = 4 * Math.PI * r * r;

console.log("Volume bola : ", V.toFixed(2));
console.log("Luas permukaan bola : ", L.toFixed(2));