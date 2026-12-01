// Métodos JavaScript

const data = [
  { name: "Sujeito", age: 23, salary: 4000, active: true, team: "Frontend", bonus: 0 },
  { name: "Jose", age: 36, salary: 3000, active: true, team: "Backend", bonus: 0 },
  { name: "Ana Caroline", age: 32, salary: 6000, active: true, team: "Mobile", bonus: 0 },
  { name: "Bauer", age: 28, salary: 3500, active: true, team: "Frontend", bonus: 0 },
  { name: "Matheus", age: 22, salary: 2500, active: false, team: "Mobile", bonus: 0 },
];

// .find() - Percorre o array e com base na condição, devolve o primeiro item que encontrar.

/* const user = data.find((user) => {
    return user.age >= 25;
})

console.log(user); */

// .filter() - Percorre o array e devolve itens com base na condição.

/* const user = data.filter((user) => {
    return user.salary >= 4000;
})

console.log(user); */

// .findIndex() - Devolve uma posição de um item em um array, pode ser manipulado.

/* const indexUser = data.findIndex((user) => {
    return user.name === "Jose";
})

console.log(indexUser);
console.log(data[indexUser].active = false);
console.log(data); */

// .map() - Percorre o array para ser manipulado e retorna um novo array, sem alterar o original.

/* const users = data.map((user, index) => {
    if (user.salary <= 2500) {
        user.salary += 900;
        user.bonus += 1;
    }

    return {
        name: user.name,
        salary: user.salary,
        bonus: user.bonus
    }
})

console.log(users) */

// .reverse() - Inverte a ordem dos itens de um array.
/* console.log(data.reverse()) */

// .Some() - Percorre o array até satisfazer a condição e retorna um valor booleano (true/false).

/* const userInactive = data.some((user) => {
    return user.active === false;
})

console.log(userInactive); */

/* .Every() - Percorre o array deolvendo um valor booleano de acordo com a condição, porém todos os itens precisam satisfazer a condição para retornar true. */

/* const userInactive = data.every((user) => {
    return user.active === true;
})

console.log(userInactive); */

// .Reduce() - Usado para reduzir cálculos ou totalizações.

/* const totalSalarios = data.reduce((total, user) => {
    return total += user.salary;
}, 0)

console.log(totalSalarios) */
