// Curso para Casais: mostra a ligação para o formulário a partir do dia de abertura.
const inscricao = document.querySelector('[data-inscricao]');

if (inscricao) {
  const hojeLisboa = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date());
  if (hojeLisboa >= inscricao.dataset.abre) {
    inscricao.hidden = false;
    document.querySelector('[data-inscricao-fechada]').hidden = true;
  }
}
