alert(" Área Total de Dois Retângulos")

let base1 = Number(prompt("Digite a base do primeiro retângulo:"));
let altura1 = Number(prompt("Digite a altura do primeiro retângulo:"));

let base2 = Number(prompt("Digite a base do segundo retângulo:"));
let altura2 = Number(prompt("Digite a altura do segundo retângulo:"));


let area1 = base1 * altura1;
let area2 = base2 * altura2;


let areaTotal = area1 + area2;

// Saída
alert("Área total dos retângulos: " + areaTotal);