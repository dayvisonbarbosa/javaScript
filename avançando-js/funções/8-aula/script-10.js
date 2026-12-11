// Exercícios com forEach()

/* Exercício 10.1: Dado o array const tarefas = ["revisar código", "escrever testes", "atualizar docs"];, percorra o array exibindo uma mensagem para cada tarefa no console. */

const tarefas = ["revisar código", "escrever testes", "atualizar docs"];

tarefas.forEach((tarefa, i) => {
    console.log(`${i + 1}- ${tarefa}`);
})

/* Exercício 10.2: Dado o array const precos = [29.9, 49.9, 15.0, 89.9];, percorra o array exibindo no console cada preço formatado (por exemplo, com prefixo de moeda ou indicação de item). */

const precos = [29.9, 49.9, 15.0, 89.9];

precos.forEach((preco, i) => {
    console.log(`Item ${i + 1} - R$${preco}`)
})


