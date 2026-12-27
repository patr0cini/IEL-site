// O site só é gerado quando se publica. Este script esconde, no dia em que
// a página é vista, os eventos que entretanto já passaram.
const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date());

document.querySelectorAll('[data-ultimo-dia]').forEach((evento) => {
  if (evento.dataset.ultimoDia < hoje) evento.remove();
});

document.querySelectorAll('[data-mes]').forEach((mes) => {
  if (!mes.querySelector('[data-ultimo-dia]')) mes.remove();
});

const semEventos = document.querySelector('[data-sem-eventos]');
if (semEventos && !document.querySelector('[data-ultimo-dia]')) semEventos.hidden = false;
