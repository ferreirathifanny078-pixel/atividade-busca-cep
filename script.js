// pega os elementos da página
const cep = document.getElementById('cep');
const aviso = document.getElementById('aviso');
const endereco = document.getElementById('endereco');

// quando clicar em buscar
document.getElementById('buscar').addEventListener('click', function() {
    // tira o traço e os espaços: 01001-000 vira 01001000
    const numeros = cep.value.replace("-", "").trim();
    aviso.textContent = "CEP digitado: " + numeros;
});