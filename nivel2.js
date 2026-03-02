//5:
function atualizarIdade(usuario, novaIdade) {
    return { ...usuario, idade: novaIdade };
}

const usuario = { nome: 'Ana', idade: 25 };

const usuarioAtualizado = atualizarIdade(usuario, 26);

console.log(usuario);
console.log(usuarioAtualizado);

console.log('-----------------------------------------------------------------------');


//6:
const pessoa = { nome: 'João', idade: 30 };

function addPropriedade(pessoa, novaPropriedade, valor) {
    return { ...pessoa, [novaPropriedade]: valor };
}
console.log(addPropriedade(pessoa, 'profissao', 'policial'));

console.log('-----------------------------------------------------------------------');

//7:
function adicionarAoCarrinho(produtos, novoProduto) {
    return [...produtos, novoProduto];
}

const carrinho = [
    { nome: 'Teclado', preco: 200 },
    { nome: 'Monitor', preco: 900 },
];

const novoProduto = { nome: 'Mouse', preco: 150 };

const novoCarrinho = adicionarAoCarrinho(carrinho, novoProduto);

console.log(carrinho);
console.log(novoCarrinho);

console.log('---------------------------------------------------------------------');

//8:
const carnes = ['🥩'];
const massas = ['🍝'];
const sobremesas = ['🍰'];

const menuCompleto = [...carnes, ...massas, ...sobremesas];

console.log(menuCompleto);