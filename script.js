const root = document.documentElement;
const themeBtn = document.getElementById('theme');
const themeLabel = themeBtn?.querySelector('span');
const zoomBtn = document.getElementById('zoom');
const dialog = document.querySelector('dialog');
const dialogImg = dialog?.querySelector('img');
const copyBtn = document.getElementById('copy');
const copyLabel = copyBtn?.querySelector('span');

function syncThemeLabel() {
  const isLight = root.classList.contains('light');
  if (themeLabel) {
    themeLabel.textContent = isLight ? 'dark' : 'light';
  }
}

syncThemeLabel();

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isLight = root.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    syncThemeLabel();
  });
}

if (zoomBtn && dialog && dialogImg) {
  zoomBtn.addEventListener('click', () => {
    const shot = zoomBtn.querySelector('img');
    if (shot) {
      dialogImg.src = shot.src;
      dialog.showModal();
    }
  });

  dialog.addEventListener('click', () => {
    dialog.close();
  });
}

if (copyBtn && copyLabel) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      copyLabel.textContent = 'copied';
      setTimeout(() => {
        copyLabel.textContent = 'copy email';
      }, 1800);
    } catch {
      window.prompt('Copy email:', email);
    }
  });
}
