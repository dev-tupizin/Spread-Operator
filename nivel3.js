//9:
function somarTresNumeros(a, b, c) {
	return a + b + c;
}

const numeros = [10, 20, 30];

const resultado = somarTresNumeros(...numeros);

console.log(resultado);

console.log('---------------------------------------------------------------------');

//10:
/*Se você passar menos de 3 valores, a função não lança erro automaticamente em JavaScript.
Parâmetros faltando viram undefined.
Na conta a + b + c, qualquer soma numérica com undefined resulta em NaN.
Exemplo: somarTresNumeros(...[10, 20]) → 10 + 20 + undefined → NaN.
*/