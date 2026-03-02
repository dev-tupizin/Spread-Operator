//1:
const numeros = [1, 2, 3];

const copiar = [...numeros];

console.log(copiar);

console.log(
    '---------------------------------------------------------------------------------------');

//2:
const fruta = ['🍎 Maçã', '🍌 Banana'];

const adicionarFruta = (novaFruta) => {
    fruta.push(novaFruta);
};

adicionarFruta('🍇 Uva');

console.log(fruta);

console.log(
    '---------------------------------------------------------------------------------------');

//3:
array1 = [1, 2, 3];
array2 = [4, 5, 6];

const arrayFinal = [...array1, ...array2];

console.log(arrayFinal);

console.log(
    '---------------------------------------------------------------------------------------');

//4:
const lista = [10, 20, 30];
const copia = [...lista];
copia.push(40);

console.log(lista);
console.log(copia);