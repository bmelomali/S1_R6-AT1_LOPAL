let numero = [];

for (let i = 0; i < 5; i++) {
    
    while (true) {

        numero[i] = Number(prompt(`Digite um número`));
        if (isNaN(numero[i])) {
            alert(`Valor inválido, tente novamente!`);
    }else{
            break;
        }
    }
}

let maior = "=== NÚMEROS ===\n\n";

for (let i = 0; i < numero.length; i++) {
    maior += "Números selecionados: " + numero[i] + "\n";
    maior += "-------------------------\n";
    
}
alert(maior);
 
