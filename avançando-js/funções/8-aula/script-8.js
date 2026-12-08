// Exercícios com .reduce()

/* Exercício 8.1: Dado o array const gastos = [35, 50, 20, 15, 30];, calcule a soma total de todos os gastos começando de 0. */

const gastos = [35, 50, 20, 15, 30];

const total = gastos.reduce((tot, valor) => {return tot + valor;}, 0);

console.log(total);

/* Exercício 8.2: Dado o array const pontosPorRodada = [10, 25, 15, 40];, calcule a soma total dos pontos começando de 100 (bônus inicial). */

const pontosPorRodada = [10, 25, 15, 40];

const totalComBonus = pontosPorRodada.reduce((totP, pontos) => {return totP + pontos;  }, 100);

console.log(totalComBonus)