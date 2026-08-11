function avaliarFuncionario() {
    // Lógica para avaliar o funcionário
let nome = document.getElementById("nome").value
let anos = document.getElementById("anos").value
let salario = document.getElementById("salario").value

let nível;
let bonus;
let pagamento;

if (anos < 2) {
    nível = "Júnior";
}else if (anos <= 5) {
    nível = "Pleno";
}else {
    nível = "Sênior";
}

// verificação do salário e cálculo do bônus
if (salario < 2500){
    bonus = 300;
}else{
    bonus = 0;
}

//calculo do pagamento
pagamento = salario + bonus;

//salario = salario + bonus;

document.getElementById("resultado").innerHTML = `

<h2>Resultado da Avaliação</h2>
<p>Funcionário: ${nome}</p>
<p>Nível: ${nível}</p>
<p>Salário: R$ ${salario}</p>
<p>Bônus: R$ ${bonus}</p>
<p>Pagamento Total: R$ ${pagamento}</p>
`;

}   