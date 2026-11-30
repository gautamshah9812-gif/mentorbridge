/*
 * theme.js
 * Purpose: applies the saved light or dark mode before the page appears,
 * so it does not flash. It loads in the <head>, before jQuery, so it uses
 * plain JavaScript. main.js controls the button.
 */
(function () {
  const { storage } = MentorBridge;
  const root = document.documentElement;
  const isDark = storage.read(storage.KEYS.theme, 'light') === 'dark';

  /* Tells the CSS that JavaScript is on, so the mobile menu starts closed. */
  root.classList.add('js');
  root.setAttribute('data-theme', isDark ? 'dark' : 'light');
}());
