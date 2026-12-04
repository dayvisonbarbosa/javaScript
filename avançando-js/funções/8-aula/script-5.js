// Exercícios com .reverse()

/* Exercício 5.1: Dado o array const etapas = ["planejar", "codar", "testar", "publicar"];, inverta a ordem das etapas e exiba o resultado. */

const etapas = ["planejar", "codar", "testar", "publicar"];

const guardarEtapas = ["planejar", "codar", "testar", "publicar"];

etapas.reverse();

const ordem = ["última","penúltima","ante-penúltima","primeira"]

for (let i = 0; i < etapas.length; i++) {
    console.log(`A etapa ${guardarEtapas[i]} trocou de posição com ${etapas[i]} e passou à ser a ${ordem[i]}`)
}

/* Exercício 5.2: Dado o array const sequencia = [1, 2, 3, 4, 5];, inverta a ordem dos números para que fiquem do maior para o menor. */

const sequencia = [1, 2, 3, 4, 5];
sequencia.reverse()

console.log(sequencia);