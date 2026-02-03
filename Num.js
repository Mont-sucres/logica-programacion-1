
alert("Hola, debera de ingresar 3 numeroa a continuacion")
let num1 = parseInt(prompt("Ingrese el primer numero:"))
let num2 = parseInt(prompt("Ingrese el segundo numero:"))
let num3 = parseInt(prompt("Ingrese el tercer numero:"))

let numeros = [num1,num2,num3]
let mayorMenor = [...numeros].sort((a,b) => b - a)
let menorMayor = [...numeros].sort((a,b) => a - b)

console.log("orden de Mayor-Menor",mayorMenor.join(","))
console.log("orden de Menor-Mayor",menorMayor.join(","))

if (num1===num2 && num2===num3){
    console.log("Los tres numeros son iguales")
}else if (num1===num2|| num2===num3||num1===num3){
    console.log("Dos numeros son iguales")
}else{
    console.log("Todos los numeros son diferentes")
}

document.getElementById("resultado").innerHTML = ` <p><strong>Orden descendente:</strong> ${mayorMenor.join(", ")}</p> <p><strong>Orden ascendente:</strong> ${menorMayor.join(", ")}</p>`;
//**Entradas: 4, 4, 2.Salida:
//4, 4, 2.
//2, 4, 4.
