// Envia o formulário de contacto diretamente (sem abrir o programa de email),
// através do serviço FormSubmit, e mostra a confirmação na própria página.
const form = document.querySelector('[data-contact-form]');

if (form) {
  const confirmation = document.querySelector('[data-contact-confirmation]');
  const endpoint = form.getAttribute('action');

  const mostrar = (texto, erro) => {
    if (!confirmation) return;
    confirmation.textContent = texto;
    confirmation.hidden = false;
    confirmation.classList.toggle('form-confirmation--error', Boolean(erro));
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // campo-armadilha: se estiver preenchido, é spam — ignora em silêncio
    if (form.querySelector('[name="_honey"]')?.value) return;

    const botao = form.querySelector('button[type="submit"]');
    const textoBotao = botao.textContent;
    botao.disabled = true;
    botao.textContent = 'A enviar…';

    try {
      const resposta = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!resposta.ok) throw new Error('resposta não OK');
      form.reset();
      mostrar('Obrigado pelo envio! Responderemos assim que possível.');
    } catch {
      mostrar('Não foi possível enviar agora. Tente novamente ou escreva para info@iel.pt.', true);
    } finally {
      botao.disabled = false;
      botao.textContent = textoBotao;
    }
  });
}
