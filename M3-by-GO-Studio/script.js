(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const toast = document.getElementById('toast');

  // Configure this URL when the GO Studio organization repository is created.
  const GITHUB_REPOSITORY_URL = 'https://github.com/';
  document.querySelectorAll('.github-link').forEach(link => link.href = GITHUB_REPOSITORY_URL);

  const savedTheme = (() => { try { return localStorage.getItem('m3-theme'); } catch (_) { return null; } })();
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  themeToggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('m3-theme', root.dataset.theme); } catch (_) {}
    themeToggle.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.hidden = isOpen;
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.hidden = true; menuToggle.setAttribute('aria-expanded', 'false');
  }));

  function showToast(message) {
    toast.textContent = message; toast.classList.add('show');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 1900);
  }
  document.querySelectorAll('.copy-button').forEach(button => button.addEventListener('click', async () => {
    const text = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Code copied to clipboard');
    } catch (_) {
      const area = document.createElement('textarea'); area.value = text;
      document.body.appendChild(area); area.select();
      try { document.execCommand('copy'); showToast('Code copied to clipboard'); }
      catch (_) { showToast('Select and copy the code manually'); }
      area.remove();
    }
  }));

  document.getElementById('year').textContent = new Date().getFullYear();
})();


