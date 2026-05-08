alert("Salário com Aumento")

let salario = Number(prompt("digite o salario atual"))
let percentual = Number(prompt("digite o percentual do aumento"))

let novoSalario = salario + (salario * percentual / 100)

alert("o novo salario é de " + novoSalario)

