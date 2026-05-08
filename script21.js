alert("Troca de Valores")

let A = Number(prompt("Digite o valor de A:"));
let B = Number(prompt("Digite o valor de B:"));


let troca = A;

A = B;
B = troca;


alert("Novo valor de A: " + A);
alert("Novo valor de B: " + B);