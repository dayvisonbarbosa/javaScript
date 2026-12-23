/* - Clicar em 1.
- Clicar em +.
- Clicar em 2.
- Clicar em =.
- Mostrar 3 no painel. */




const painel = document.getElementById("painel");

let numero = ""
let array = []
let tot = 0

function um() {
    painel.innerHTML += "1"
    numero += "1"
    return numero
}

function dois() {
    painel.innerHTML += "2"
    numero += "2"
    return numero
}

function tres() {
    painel.innerHTML += "3"
    numero += "3"
    return numero
}

function quatro() {
    painel.innerHTML += "4"
    numero += "4"
    return numero
}

function cinco() {
    painel.innerHTML += "5"
    numero += "5"
    return numero
}

function seis() {
    painel.innerHTML += "6"
    numero += "6"
    return numero
}

function sete() {
    painel.innerHTML += "7"
    numero += "7"
    return numero
}

function oito() {
    painel.innerHTML += "8"
    numero += "8"
    return numero
}

function nove() {
    painel.innerHTML += "9"
    numero += "9"
    return numero
}

function zero() {
    painel.innerHTML += "0"
    numero += "0"
    return numero
}

function somar() {
    painel.innerHTML += "+"
    array.push(Number(numero))
    numero = ""
}

function igual() {
    array.push(Number(numero))

    for (let num of array) {
        tot += num;
    }

    painel.innerHTML += ` = ${tot}`
} 



