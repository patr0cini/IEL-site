---
layout: layouts/page.njk
title: Onde Estamos
eyebrow: Visite-nos
lead: Será muito bem-vindo na Igreja Evangélica de Livramento.
banner: /assets/img/paginas/onde-estamos.jpg
bannerPos: center 20%
---

<div class="contact-grid">
  <section aria-labelledby="contactos-title">
    <h2 id="contactos-title">Contactos</h2>
    <ul class="contact-list">
      <li><strong>Morada</strong><a href="{{ site.address.mapsUrl }}" target="_blank" rel="noopener">{{ site.address.street }}<br>{{ site.address.postal }}</a></li>
      <li><strong>Email</strong><a href="mailto:{{ site.email }}">{{ site.email }}</a></li>
      <li><strong>Telefone</strong><a href="tel:+351{{ site.phone }}">{{ site.phoneDisplay }}</a>{% if site.phoneNote %}<span class="contact-note">{{ site.phoneNote }}</span>{% endif %}</li>
    </ul>
    <p>Encontre também a igreja no <a href="{{ site.social.facebook }}" target="_blank" rel="noopener">Facebook</a> e no <a href="{{ site.social.youtube }}" target="_blank" rel="noopener">YouTube</a>.</p>
  </section>
  <section aria-labelledby="form-title">
    <h2 id="form-title">Envie-nos uma mensagem</h2>
    <p>Escreva aqui e a sua mensagem chega-nos diretamente. Deixe o seu email para lhe respondermos.</p>
    <form class="contact-form" action="https://formsubmit.co/ajax/{{ site.email }}" method="POST" data-contact-form>
      <div class="form-field"><label for="nome">Nome</label><input id="nome" name="nome" autocomplete="name" required></div>
      <div class="form-field"><label for="email">Email</label><input id="email" type="email" name="email" autocomplete="email" required></div>
      <div class="form-field"><label for="mensagem">Mensagem</label><textarea id="mensagem" name="mensagem" rows="6" required></textarea></div>
      <input type="hidden" name="_subject" value="Mensagem do site — Igreja Evangélica de Livramento">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_captcha" value="false">
      <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" class="form-honey">
      <button class="btn btn--primary" type="submit">Enviar</button>
      <p class="form-confirmation" data-contact-confirmation hidden role="status"></p>
    </form>
  </section>
</div>

<section class="map-section" aria-labelledby="mapa-title">
  <h2 id="mapa-title">Como chegar</h2>
  <div class="embed embed--map"><iframe title="Mapa da Igreja Evangélica de Livramento" loading="lazy" src="https://www.google.com/maps?q=Largo%20das%20Courelas%208%2C%202665-001%20Azueira&output=embed"></iframe></div>
</section>
