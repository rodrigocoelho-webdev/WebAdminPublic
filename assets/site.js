(() => {
  const chaveTema = 'webadmin-site-tema';
  const raiz = document.documentElement;
  const salvo = localStorage.getItem(chaveTema);
  const prefereEscuro = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const temaInicial = salvo || ("escuro" === 'sistema' ? (prefereEscuro ? 'escuro' : 'claro') : "escuro");
  if (temaInicial === 'escuro') raiz.classList.add('dark');
  else raiz.classList.remove('dark');

  const botaoTema = document.getElementById('botao-tema-site');
  if (botaoTema) {
    botaoTema.addEventListener('click', () => {
      const escuro = raiz.classList.toggle('dark');
      localStorage.setItem(chaveTema, escuro ? 'escuro' : 'claro');
    });
  }

  const campoBusca = document.getElementById('campo-busca-site');
  const grade = document.getElementById('grade-posts-site');
  if (campoBusca && grade) {
    campoBusca.addEventListener('input', () => {
      const termo = campoBusca.value.trim().toLowerCase();
      const cards = grade.querySelectorAll('.blog-card');
      cards.forEach((card) => {
        const titulo = card.getAttribute('data-titulo') || '';
        const resumo = card.getAttribute('data-resumo') || '';
        const visivel = !termo || titulo.includes(termo) || resumo.includes(termo);
        card.style.display = visivel ? '' : 'none';
      });
    });
  }
})();