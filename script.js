let multi = Number(prompt("Digite um número"));

if (isNaN(multi)) {
    alert("Digite um número válido");
    
}else {
    alert(`Tabuada do ${multi} é `);

    for(let i = 1; i <= 10; i++){
        let resultado = multi * i;
        alert(`${multi} * ${i} = ${resultado}`);
    }
}
