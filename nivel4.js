//11:
function atualizarPerfil(usuario, novosDados) {
    return { ...usuario, ...novosDados };
}

const usuario = {
    nome: 'Ana',
    idade: 25,
    cidade: 'São Paulo',
};

const novosDados = {
    idade: 26,
    cidade: 'Rio de Janeiro',
};

const perfilAtualizado = atualizarPerfil(usuario, novosDados);

console.log(usuario);
console.log(perfilAtualizado);

console.log('---------------------------------------------------------------------');

//12:
function configurarSistema(padrao, usuario) {
    return { ...padrao, ...usuario };
}

const configuracaoPadrao = {
    tema: 'claro',
    idioma: 'pt-BR',
    notificacoes: true,
};

const preferenciasUsuario = {
    tema: 'escuro',
    notificacoes: false,
};

const sistemaConfigurado = configurarSistema(configuracaoPadrao, preferenciasUsuario);

console.log(configuracaoPadrao);
console.log(sistemaConfigurado);

console.log('---------------------------------------------------------------------');

//13:
function fazerJogada(tabuleiro, posicao, simbolo) {
    const novoTabuleiro = [...tabuleiro];
    novoTabuleiro[posicao] = simbolo;
    return novoTabuleiro;
}

const tabuleiro = ['', '', '', '', '', '', '', '', ''];

const tabuleiroAtualizado = fazerJogada(tabuleiro, 4, 'X');

console.log(tabuleiro);
console.log(tabuleiroAtualizado);

console.log('---------------------------------------------------------------------');

//14:
/*
O Spread Operator é essencial no React porque permite atualizar dados sem modificar o original.
Isso cria um novo objeto/array, e o React percebe essa mudança rapidamente para renderizar a tela corretamente.
Sem isso, podem surgir bugs de estado e atualizações que não aparecem na interface.
Em resumo: Spread = código mais previsível, seguro e fácil de manter no React.
*/