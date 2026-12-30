try { document.documentElement.dataset.theme = localStorage.getItem('bof3-theme') === 'light' ? 'light' : 'dark'; } catch { /* Storage may be disabled. Dark remains available. */ }
