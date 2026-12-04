// Exercícios com .some()

/* Exercício 6.1: Dado o array const temperaturas = [21, 24, 19, 32, 22];, verifique se existe pelo menos uma temperatura acima de 30 graus (retornando true ou false). */

const temperaturas = [21, 24, 19, 22, 33];

const verifique = temperaturas.some((temperatura) => {
    return temperatura > 30;
});

const passou = temperaturas.find((temperatura) => {
    return temperatura > 30;
});

const valido = () => console.log(`A temperatura ${passou} passou no teste.`);

const invalido = () => console.log("Não encontramos uma temperatura maior que 30 graus.");

verifique ? valido() : invalido();

/* Exercício 6.2: Dado o array const tags = ["js", "frontend", "react", "api"];, verifique se existe pelo menos uma tag igual a "backend". */

const tags = ["js", "frontend", "react", "api", "backend"];

const verificar = tags.some((tag) => {
    return tag === "backend";
});

const incluida = () => console.log("A palavra backend foi encontrada.");

const naoIncluida = () => console.log("A palavra backend não foi encontrada.");

verificar ? incluida() : naoIncluida();