/* - Clicar em 1.
- Clicar em +.
- Clicar em 2.
- Clicar em =.
- Mostrar 3 no painel. */




const painel = document.getElementById("painel");

let n1 = ""

function um() {
    painel.innerHTML += "1"
    n1 += "1"
    return n1
}

let n2 = ""

function dois() {
    painel.innerHTML += "2"
    n2 += "2"
    return n2
}

function mais() {
    painel.innerHTML += " + "
}

function igual() {
    painel.innerHTML += ` = ${Number(n1) + Number(n2)}`
}
