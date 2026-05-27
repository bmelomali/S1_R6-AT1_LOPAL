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

let produtoBarato = produtos[0];

for (let i = 0; i < produtos.length; i++) {
    somaTotal += produtos[i].precoProduto;
    if (produtos[i].precoProduto < produtoBarato.precoProduto) {
        produtoBarato = produtos[i];
    }
}

let produtoCaro = produtos[0];

for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].precoProduto > produtoCaro.precoProduto) {
        produtoCaro = produtos[i];
    }   
}

alert(`O produto mais barato é ${produtoBarato.nomeProduto} e custa R$${produtoBarato.precoProduto.toFixed(2)}. O produto mais caro é ${produtoCaro.nomeProduto} e custa R$${produtoCaro.precoProduto.toFixed(2)}`);

