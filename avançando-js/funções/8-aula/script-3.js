// Exercícios com findIndex()

/* Exercício 3.1: Dado o array const notas = [4.5, 6.0, 8.5, 7.0, 9.5];, descubra o índice da primeira nota maior ou igual a 7.0. */

const notas = [4.5, 6.0, 8.5, 7.0, 9.5];

const iMaiorOuIgualASete = notas.findIndex((nota) => {
    return nota >= 7;
}
)

console.log(`A primeira nota >= 7 está no índice ${iMaiorOuIgualASete}`);

/* Exercício 3.2: Dado o array const tarefas = ["estudar", "treinar", "ler", "revisar", "dormir"];, encontre a posição (índice) da primeira tarefa que começa com a letra "r". */

const tarefas = ["estudar", "treinar", "ler", "revisar", "dormir"];

const iComecaComR = tarefas.findIndex((tarefa) => {
    return tarefa.startsWith("r");
})

console.log(`A primeira tarefa que começa com r está no índice ${iComecaComR}`);