const laboratorio = document.querySelector('.votazione');
const confronto = document.getElementById('confronto');

laboratorio.addEventListener('change', () => {
  const prima = laboratorio.querySelector('input[name="prima"]:checked')?.value;
  const dopo = laboratorio.querySelector('input[name="dopo"]:checked')?.value;
  if (!prima || !dopo) return;
  if (prima === 'indeciso') {
    confronto.textContent = 'Hai preso posizione dopo aver ascoltato. Quale previsione ti ha aiutato a decidere?';
  } else if (prima === dopo) {
    confronto.textContent = 'Hai confermato il tuo voto. Qual è la ragione più forte di chi voterebbe diversamente?';
  } else {
    confronto.textContent = 'Hai cambiato voto. Quale conseguenza avevi trascurato nella tua prima scelta?';
  }
});
