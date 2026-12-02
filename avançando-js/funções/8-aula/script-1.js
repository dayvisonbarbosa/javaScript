// Exercícios com .find()

// Exercício 1.1: Dado o array const numeros = [12, 45, 7, 89, 23, 64];, encontre e exiba o primeiro número maior que 50.

const numeros = [12, 45, 7, 89, 23, 64];

const maiorQueCinquenta = numeros.find((num) => {
    return num > 50;
})

console.log(maiorQueCinquenta)

/* Exercício 1.2: Dado o array const linguagens = ["HTML", "CSS", "Python", "JavaScript", "PHP"];, encontre e exiba a primeira linguagem que tenha mais de 6 letras. */

const linguagens = ["HTML", "CSS", "Python", "JavaScript", "PHP"];

const maisQueSeisLetras  = linguagens.find((linguagem) => {
    return linguagem.length > 6;
})

console.log(maisQueSeisLetras);