import { somar } from "./calculadora.js";

const numeroUm = document.getElementById("numero-um");
const numeroDois = document.getElementById("numero-dois");
const botaoSomar = document.getElementById("btn-so-mar");
const resultado = document.getElementById("resultado");

botaoSomar.addEventListener("click", function () {
  const valorUm = Number(numeroUm.value);
  const valorDois = Number(numeroDois.value);

  const resultadoSoma = somar(valorUm, valorDois);

  resultado.innerHTML = resultadoSoma;
});
