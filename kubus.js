const prompt = require("prompt-sync")();

let s = Number(prompt("Masukan nilai s: "));

let V = s * s * s;
let L = 6 * s * s;

console.log("Volume kubus: ", V.toFixed(2));
console.log("Luas permukanaan lengkaran: ", L.toFixed(2));
