{
  const root = document.documentElement;
  let region = 'japanese';
  try {
    root.dataset.theme = localStorage.getItem('bof3-theme') === 'light' ? 'light' : 'dark';
    const saved = localStorage.getItem('bof3-picture-language');
    if (['north-american','european'].includes(saved)) region = saved;
  } catch { /* Storage may be disabled. Dark and Japanese remain available. */ }
  // Set before the page is drawn, so the other language never flashes.
  root.dataset.pictureRegion = region;
  root.dataset.pictureLanguage = region === 'japanese' ? 'japanese' : 'english';
}
