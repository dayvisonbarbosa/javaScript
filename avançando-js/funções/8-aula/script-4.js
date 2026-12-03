// Exercícios com .map()

/* Exercício 4.1: Dado o array const precos = [10, 25, 40, 15];, gere um novo array com cada valor multiplicado por 3 (sem alterar o array original). */

const precos = [10, 25, 40, 15];

const multiplicadoPorTres = precos.map((preco) => {
    return preco *3;
})

for (let i = 0; i < precos.length; i++) {
    console.log(`${precos[i]} * 3 = ${multiplicadoPorTres[i]}`);
}

/* Exercício 4.2: Dado o array const nomes = ["ana", "pedro", "maria", "lucas"];, gere um novo array com todos os nomes em letras maiúsculas (sem alterar o array original). */

const nomes = ["ana", "pedro", "maria", "lucas"];

const nomesEmMaiusculas = nomes.map((nome) => {
    return nome.toUpperCase();
})

console.log(nomesEmMaiusculas);