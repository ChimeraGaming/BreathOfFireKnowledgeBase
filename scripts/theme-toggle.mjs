export const themeToggle = `<button id="theme-toggle" class="theme-toggle" type="button" aria-label="Switch to light theme" aria-pressed="true">
  <span class="theme-toggle__track" aria-hidden="true">
    <svg class="theme-toggle__stars" width="34" height="28" viewBox="0 0 34 28" focusable="false">
      <path d="m12 6 1.1 2.9L16 10l-2.9 1.1L12 14l-1.1-2.9L8 10l2.9-1.1Z"/>
      <circle cx="25" cy="7" r="1.25"/>
      <circle cx="23" cy="20" r="1.5"/>
      <circle cx="6" cy="21" r="1"/>
    </svg>
    <svg class="theme-toggle__cloud" width="29" height="21" viewBox="0 0 29 21" focusable="false">
      <path d="M7 18a5 5 0 0 1-.3-10 7 7 0 0 1 13.5-1.5A5.8 5.8 0 0 1 23 18Z"/>
    </svg>
    <span class="theme-toggle__thumb">
      <svg class="theme-toggle__moon" width="24" height="24" viewBox="0 0 24 24" focusable="false">
        <path class="theme-toggle__moon-disc" d="M19.8 16.6A9.5 9.5 0 0 1 7.4 4.2a9.6 9.6 0 1 0 12.4 12.4Z"/>
      </svg>
      <svg class="theme-toggle__sun" width="24" height="24" viewBox="0 0 24 24" focusable="false">
        <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"/>
        <circle cx="12" cy="12" r="6.7"/>
      </svg>
    </span>
  </span>
</button>`;
