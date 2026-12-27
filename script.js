const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const copyBtn = document.getElementById('copy-email');

function setTheme(theme) {
  root.dataset.theme = theme;
  if (themeBtn) {
    themeBtn.textContent = theme === 'dark' ? 'light' : 'dark';
  }
}

const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    setTheme(next);
  });
}

if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'copied!';
      setTimeout(() => {
        copyBtn.textContent = 'copy email';
      }, 1600);
    } catch {
      copyBtn.textContent = 'error';
    }
  });
}
