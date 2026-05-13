let resultado = 7;
let soma = 0;
let numero;
let contador = 0;

while(resultado != 0) {
    
    contador ++;

    do {
        numero = Number(prompt("Digite um número"));
    } while (isNaN(numero));
    soma = soma + numero;
    resultado = numero;

}
alert("A quantidade de números digitados é " + (contador -1 )+ ", a soma total é de " + soma + " e a média séra de " + soma / (contador -1))

