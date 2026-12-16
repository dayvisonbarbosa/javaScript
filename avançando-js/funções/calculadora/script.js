/* Simulador de Calculadora com Histórico em Array

Um painel simples onde você informa dois números e escolhe a operação (soma, subtracao, multiplicacao, divisao), com o resultado exibido na tela e registrado em um array de histórico.

O que exercitar: Funções declaradas, arrow functions e retorno de valores para cada operação.

Como encaixar arrays e lógica: Guardar os resultados em um array, exibir a lista na tela com .forEach(), limpar ou inverter a ordem com .reverse() e usar operador ternário para tratar casos como divisão por zero ou lista vazia.

Toque extra da playlist: Usar uma variável com o nome da operação para disparar a função correspondente de forma dinâmica. */

const hst = document.getElementById("historico");

function somar() {
    const num1 = document.getElementById("num1");
    const num2 = document.getElementById("num2");

    const n1 = Number(num1.value);
    const n2 = Number(num2.value);
    const resultado = n1 + n2;

    const linha = document.createElement("p");
    linha.textContent = `${n1} + ${n2} = ${resultado}`;
    hst.appendChild(linha);
}

