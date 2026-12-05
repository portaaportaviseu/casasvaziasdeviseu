/* Mapa das Velharias - JavaScript puro (sem bibliotecas) */
(function () {
  var cover = document.getElementById('cover');

  // 0) Menu hambúrguer (ecrãs pequenos)
  var header = document.querySelector('header');
  var burger = header.querySelector('.burger');
  header.classList.add('has-js');
  function menu(open) {
    header.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  burger.addEventListener('click', function () { menu(!header.classList.contains('open')); });
  header.querySelectorAll('nav a, nav button').forEach(function (el) {
    el.addEventListener('click', function () { menu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('open')) { menu(false); burger.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) menu(false);
  });
  // Cliques dentro do mapa (iframe) não chegam à página, mas fazem a janela perder o foco
  window.addEventListener('blur', function () { menu(false); });

  // 1) Janela de entrada: abre ao carregar e fecha com um clique em QUALQUER sítio
  //    (ou Esc / Enter / Espaço no botão "Entrar no mapa").
  cover.addEventListener('click', function () { cover.close(); });

  // 2) Botões do header abrem as janelas (data-open="sobre|ajuda|ficha")
  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = document.getElementById(b.dataset.open);
      if (d && !d.open) d.showModal();
    });
  });

  // 3) Janelas de texto: fecham no "×" ou ao clicar fora do painel (no fundo escurecido)
  document.querySelectorAll('dialog.modal').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.querySelectorAll('[data-close]').forEach(function (b) {
      b.addEventListener('click', function () { d.close(); });
    });
  });

  // 4) Ligações diretas: #sobre, #ajuda, #ficha abrem logo essa janela (em vez da entrada)
  var target = document.getElementById((location.hash || '').slice(1));
  if (target && target.classList.contains('modal')) target.showModal();
  else cover.showModal();
})();
