const form = document.getElementById('parquimetroForm');
const resultado = document.getElementById('resultado');

// Regras: R$1 = 30min, R$2 = 60min, R$3 = 90min
const tarifas = {
  1: 30,
  2: 60,
  3: 90
};

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const valor = parseFloat(document.getElementById('valor').value);

  if (isNaN(valor) || valor < 1) {
    resultado.textContent = 'Valor insuficiente. O mínimo é R$1,00.';
    resultado.style.color = 'red';
    return;
  }

  let tempo = 0;
  let troco = 0;

  if (tarifas[valor]) {
    tempo = tarifas[valor];
  } else {
    // pega o maior valor possível dentro das tarifas
    const valores = Object.keys(tarifas).map(Number).sort((a, b) => b - a);
    for (let v of valores) {
      if (valor >= v) {
        tempo = tarifas[v];
        troco = valor - v;
        break;
      }
    }
  }

  resultado.textContent = `Tempo de permanência: ${tempo} minutos. Troco: R$ ${troco.toFixed(2)}.`;
  resultado.style.color = 'green';
});
