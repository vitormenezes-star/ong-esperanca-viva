// Máscara para CPF
function aplicarMascaraCPF(valor) {
valor = valor.replace(/\D/g, "");
valor = valor.slice(0, 11);


if (valor.length > 9) {
valor = valor.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
} else if (valor.length > 6) {
valor = valor.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3");
} else if (valor.length > 3) {
valor = valor.replace(/(\d{3})(\d{1,3})/, "$1.$2");
}


return valor;
}


// Máscara para telefone (formato (00) 00000-0000)
function aplicarMascaraTelefone(valor) {
valor = valor.replace(/\D/g, "");
valor = valor.slice(0, 11);


if (valor.length > 6) {
valor = valor.replace(/(\d{2})(\d{5})(\d{1,4})/, "($1) $2-$3");
} else if (valor.length > 2) {
valor = valor.replace(/(\d{2})(\d{1,5})/, "($1) $2");
} else if (valor.length > 0) {
valor = valor.replace(/(\d{1,2})/, "($1");
}


return valor;
}


// Máscara para CEP (00000-000)
function aplicarMascaraCEP(valor) {
valor = valor.replace(/\D/g, "");
valor = valor.slice(0, 8);


if (valor.length > 5) {
valor = valor.replace(/(\d{5})(\d{1,3})/, "$1-$2");
}


return valor;
}


// Aplica máscaras nos campos assim que a página de cadastro carregar
window.addEventListener("DOMContentLoaded", function () {
var cpfInput = document.getElementById("cpf");
var telefoneInput = document.getElementById("telefone");
var cepInput = document.getElementById("cep");


if (cpfInput) {
cpfInput.addEventListener("input", function (event) {
event.target.value = aplicarMascaraCPF(event.target.value);
});
}


if (telefoneInput) {
telefoneInput.addEventListener("input", function (event) {
event.target.value = aplicarMascaraTelefone(event.target.value);
});
}


if (cepInput) {
cepInput.addEventListener("input", function (event) {
event.target.value = aplicarMascaraCEP(event.target.value);
});
}
});