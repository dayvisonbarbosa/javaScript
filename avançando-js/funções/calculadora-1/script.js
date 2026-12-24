const painel = document.getElementById("painel");

let array = [];
let numero = "";
let acabouDeCalcular = false;

function adicionarDigito(digito) {
    if (acabouDeCalcular) {
        painel.textContent = "";
        array = [];
        acabouDeCalcular = false;
    }

    painel.textContent += digito;
    numero += digito;
}

function um() { adicionarDigito("1"); }
function dois() { adicionarDigito("2"); }
function tres() { adicionarDigito("3"); }
function quatro() { adicionarDigito("4"); }
function cinco() { adicionarDigito("5"); }
function seis() { adicionarDigito("6"); }
function sete() { adicionarDigito("7"); }
function oito() { adicionarDigito("8"); }
function nove() { adicionarDigito("9"); }
function zero() { adicionarDigito("0"); }

function prepararOperacao(novoOperador) {
    if (acabouDeCalcular) {
        acabouDeCalcular = false;
    }

    if (numero === "") return;

    array.push(Number(numero));
    array.push(novoOperador);
    painel.textContent += novoOperador;
    numero = "";
}

function somar() { prepararOperacao("+"); }
function subtrair() { prepararOperacao("-"); }
function multi() { prepararOperacao("*"); }
function divi() { prepararOperacao("/"); }

function calcularSequencia(tokens) {
    let total = tokens[0];

    for (let i = 1; i < tokens.length; i += 2) {
        const op = tokens[i];
        const proximoNumero = tokens[i + 1];

        if (op === "+") {
            total += proximoNumero;
        } else if (op === "-") {
            total -= proximoNumero;
        } else if (op === "*") {
            total *= proximoNumero;
        } else if (op === "/") {
            if (proximoNumero === 0) {
                return { erro: "Impossível dividir por 0." };
            }
            total /= proximoNumero;
        }
    }

    return { erro: null, total };
}

function igual() {
    if (numero === "" || array.length === 0) return;

    array.push(Number(numero));

    const resultado = calcularSequencia(array);

    if (resultado.erro) {
        window.alert(resultado.erro);
        array = [];
        numero = "";
        painel.textContent = "";
        acabouDeCalcular = false;
        return;
    }

    painel.textContent += ` = ${resultado.total}`;

    array = [];
    numero = String(resultado.total);
    acabouDeCalcular = true;
}








