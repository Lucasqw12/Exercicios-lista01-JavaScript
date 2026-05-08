alert(" Comparação de Áreas")

let lado = Number(prompt("Digite o lado do quadrado:"));
let raio = Number(prompt("Digite o raio do círculo:"));


let areaQuadrado = lado * lado;
let areaCirculo = 3.14 * (raio * raio);


alert("Área do quadrado: " + areaQuadrado);
alert("Área do círculo: " + areaCirculo);


if (areaQuadrado > areaCirculo) {
    alert("O quadrado possui a maior área");
} else if (areaCirculo > areaQuadrado) {
    alert("O círculo possui a maior área");
} else {
    alert("As áreas são iguais");
}