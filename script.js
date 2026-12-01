const btnCalcular = document.getElementById("btnCalcular");

btnCalcular.addEventListener("click", function () {
  const nome = document.getElementById("nome").value.trim();
  const nota1 = parseFloat(document.getElementById("nota1").value);
  const nota2 = parseFloat(document.getElementById("nota2").value);
  const resultado = document.getElementById("resultado");

  if (nome === "" || isNaN(nota1) || isNaN(nota2)) {
    resultado.textContent = "Preencha todos os campos corretamente.";
    return;
  }

  const media = (nota1 + nota2) / 2;

  resultado.textContent = nome + " - " + media.toFixed(2);
});
