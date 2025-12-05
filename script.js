const form = document.getElementById('form-valida');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', function (event) {
    event.preventDefault(); // Evita recarregar a página

    const campoA = Number(document.getElementById('campoA').value);
    const campoB = Number(document.getElementById('campoB').value);

    if (campoB > campoA) {
        mensagem.textContent = "Formulário válido! B é maior que A.";
        mensagem.style.color = "white";
    } else {
        mensagem.textContent = "Formulário inválido! B precisa ser maior que A.";
        mensagem.style.color = "red";
    }
});
