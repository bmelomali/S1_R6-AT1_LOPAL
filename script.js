personagem = []

for (let i = 0; i < 1; i++) {
     let nome;
        while (true) {
            nome = prompt("Digite o nome do personagem:");

            if (nome.trim() == "") {
                alert("Nome inválido.");
            } else {
                break;
            }
        }

     let obra;
        while (true) {
            obra = prompt("Digite o nome da obra do personagem:"); 
      
            if (obra.trim() == "") {
                alert("Nome da obra inválido.");
            } else {
                break;
            }
}
     let tipo;
        while (true) {
            tipo = prompt("Digite o tipo da obra do personagem:");

            if (tipo.trim() == "") {
                alert("Tipo da obra inválido.");
            } else {
                break;
            }
        }  
     personagem [i]= {
        nome: nome,
        obra: obra,
        tipo: tipo
}
    

let texto = "=== Personagem ===\n";
 for (let i = 0; i < personagem.length; i++) {
texto += "Nome: " + personagem[i].nome + "\n";
texto += "Obra: " + personagem[i].obra + "\n";
texto += "Tipo: " + personagem[i].tipo + "\n";
}
alert(texto)

}
 
