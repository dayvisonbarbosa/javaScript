// Exercícios com .includes()

/* Exercício 9.1: Dado o array const permissoes = ["leitura", "escrita", "exportacao"];, verifique se "admin" está incluído no array (retornando true ou false). */

const permissoes = ["leitura", "escrita", "exportacao", "admin"];

let guardar = "admin"

const adminIncluso = permissoes.includes(guardar);

const incluso = () => console.log(`A palavra ${guardar} está no array.`);

const naoIncluso = () => console.log(`A palavra ${guardar} não está no array.`);

adminIncluso ? incluso() : naoIncluso();

/* Exercício 9.2: Dado o array const numerosSorteados = [7, 14, 23, 38, 42];, verifique se o número 23 está incluído no array (retornando true ou false). */

const numerosSorteados = [7, 14, 23, 38, 42];

let guardarNum = 23;

const incluso23 = numerosSorteados.includes(guardarNum);

const achei23 = () => console.log(`O número ${guardarNum} está no array.`);

const naoAchei23 = () => console.log(`O número ${guardarNum} não está no array.`);

incluso23 ? achei23() : naoAchei23();

