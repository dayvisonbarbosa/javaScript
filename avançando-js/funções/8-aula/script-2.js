// Exercícios com .filter()

/* Exercício 2.1: Dado o array const idades = [14, 22, 17, 30, 18, 12, 41];, crie um novo array apenas com as idades maiores ou iguais a 18. */

const idades = [14, 22, 17, 30, 18, 12, 41];

const maiorOuIgualADezoito = idades.filter((idade) => {
    return idade >= 18;
})

console.log(maiorOuIgualADezoito);

/* Exercício 2.2: Dado o array const palavras = ["sol", "computador", "mar", "programacao", "lua", "javascript"];, crie um novo array contendo apenas as palavras com 5 ou mais caracteres. */

const palavras = ["sol", "computador", "mar", "programacao", "lua", "javascript"];

const cincoOuMaisCaracteres = palavras.filter((palavra) => {
    return palavra.length >= 5;
})

console.log(cincoOuMaisCaracteres);