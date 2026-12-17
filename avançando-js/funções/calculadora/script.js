/* Simulador de Calculadora com Histórico em Array

Um painel simples onde você informa dois números e escolhe a operação (soma, subtracao, multiplicacao, divisao), com o resultado exibido na tela e registrado em um array de histórico.

O que exercitar: Funções declaradas, arrow functions e retorno de valores para cada operação.

Como encaixar arrays e lógica: Guardar os resultados em um array, exibir a lista na tela com .forEach(), limpar ou inverter a ordem com .reverse() e usar operador ternário para tratar casos como divisão por zero ou lista vazia.

Toque extra da playlist: Usar uma variável com o nome da operação para disparar a função correspondente de forma dinâmica. */

const select = document.getElementById("select");
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");

function adicionarHistorico(n1, operador, n2, resultado) {
    const opcao = document.createElement("option");

    opcao.textContent = `${n1} ${operador} ${n2} = ${resultado}`;

    select.appendChild(opcao);
}

function obterNumeros() {
    return {
        n1: Number(num1.value),
        n2: Number(num2.value)
    };
}

const somar = () => {
    const { n1, n2 } = obterNumeros();
    const resultado = n1 + n2;

    adicionarHistorico(n1, "+", n2, resultado);
}

const subtrair = () => {
    const { n1, n2 } = obterNumeros();
    const resultado = n1 - n2;

    adicionarHistorico(n1, "-", n2, resultado);
}

const multiplicar = () => {
    const { n1, n2 } = obterNumeros();
    const resultado = n1 * n2;

    adicionarHistorico(n1, "*", n2, resultado);
}

const dividir = () => {
    const { n1, n2 } = obterNumeros();
    const resultado = n1 / n2;

    adicionarHistorico(n1, "/", n2, resultado);
}







