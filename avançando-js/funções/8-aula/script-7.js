// Exercícios com .every()

/* Exercício 7.1: Dado o array const pontuacoes = [80, 95, 72, 88, 100];, verifique se todas as pontuações são maiores ou iguais a 70 (retornando true ou false). */

const pontuacoes = [80, 95, 40, 50, 100];

const verificar = pontuacoes.every((pontos) => {
    return pontos >= 70;
});

const menoresQue70 = pontuacoes.filter((p) => {
    return p < 70;
});

const valido = () => console.log("Todas as pontuações são maiores ou iguais a 70.");

const invalido = () => console.log(`Foram encontrados números menores que 70, sendo eles: ${menoresQue70.join(", ")}`);

verificar ? valido() : invalido();

/* Exercício 7.2: Dado o array const codigos = ["A1", "B2", "C3", "D4"];, verifique se todos os itens possuem exatamente 2 caracteres. */

const codigos = ["A1", "B2", "C3", "D4"];

const doisCaractres = codigos.every((codigo) => {
    return codigo.length === 2;
});

console.log(doisCaractres);