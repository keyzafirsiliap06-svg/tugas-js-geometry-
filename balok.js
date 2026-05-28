const prompt = require("prompt-sync")();

let p = Number(prompt("Masukan nilai p : "));
let l = Number(prompt("Masukan nilai l : "));
let t = Number(prompt("Masukan nilai t : "));

let V = p * l * t ;
let L = 2 * ((p * l) * (p * t) * (l * t));

console.log("Volume balok : ",V.toFixed(2));
console.log("Luas permukaan balok : ",L.toFixed(2));