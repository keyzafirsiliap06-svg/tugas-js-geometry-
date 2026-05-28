const prompt = require("prompt-sync")();

let r = Number(prompt("Masukan nilai r : "));
let t = Number(prompt("Masukan nilai t : "));

let V = (1 / 3) * Math.PI * r * r * t;
let S = Math.sqrt((r * r) + (t * t));
let L = Math.PI * r * (r + S);

console.log("Volume kerucut : ", V.toFixed(2));
console.log("Luas permukaan kerucut : ", L.toFixed(2));