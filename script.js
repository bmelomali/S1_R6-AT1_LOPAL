let produtos = [];
let somaTotal = 0;

for (let i = 0; i < 5; i++){
    let nome; 

    while (true) {
        nome = prompt("Digite o nome do produto solicitado:");
       
        if (nome.trim() == "") {
            alert("Nome inválido!")
        }else {
            break; 
        }
    }

    let preco;

    while (true) {
        preco = Number(prompt("Digite o preço do produto:"));
        if (isNaN(preco)) {
            alert("Você não digitou um número correto!");
        } else {
            break;
        }
    }
    produtos [i] = {
        nomeProduto:nome,
        precoProduto:preco 
    }
}

let texto = "====== Produtos e orçamentos ======\n\n";

for (let i = 0; i < produtos.length; i++) {
   texto += "Produto: " + produtos[i].nomeProduto + "\n" 
   texto += "Preço: " + produtos[i].precoProduto + "\n";
   texto += "-----------------------------\n";
    somaTotal += produtos[i].precoProduto;
}
texto += "Total: R$ " + somaTotal.toFixed(2) + "\n";
alert(texto);

