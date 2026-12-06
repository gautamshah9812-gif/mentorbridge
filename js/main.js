/*
 * main.js
 * Purpose: features used on every page: icons, mobile menu and light or dark mode.
 */
$(function () {
  const { storage, icon } = MentorBridge;
  const $root = $('html');
  const $menuButton = $('.menu-button');
  const $nav = $('.site-nav');
  const $themeButton = $('.theme-button');
  const smallScreen = window.matchMedia('(max-width: 1100px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Turns off jQuery animations for people who prefer less motion. */
  function applyMotionPreference() {
    $.fx.off = reducedMotion.matches;
  }

  /* Fills each <span data-icon="name"> with its icon. */
  function addIcons() {
    $('[data-icon]').each(function () {
      $(this).addClass('icon-slot').html(icon($(this).data('icon')));
    });
  }

  /* Opens or closes the mobile menu. */
  function setMenu(isOpen) {
    $menuButton.attr({
      'aria-expanded': String(isOpen),
      'aria-label': isOpen ? 'Close menu' : 'Open menu'
    });
    $nav.stop(true, true)[isOpen ? 'slideDown' : 'slideUp'](250);
  }

  /* Keeps the keyboard order the same as the order on screen: the theme button
     is before the menu button on small screens and after the links on large ones. */
  function arrangeHeader() {
    $nav.stop(true, true).removeAttr('style');
    $menuButton.attr({ 'aria-expanded': 'false', 'aria-label': 'Open menu' });
    if (smallScreen.matches) {
      $themeButton.insertBefore($menuButton);
    } else {
      $themeButton.insertAfter($nav);
    }
  }

  /* Applies light or dark mode. The button names the mode it switches to. */
  function applyTheme(theme) {
    const label = 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode';
    $root.attr('data-theme', theme);
    $themeButton.attr({ 'aria-label': label, title: label });
  }

  applyMotionPreference();
  reducedMotion.addEventListener('change', applyMotionPreference);

  addIcons();
  arrangeHeader();
  smallScreen.addEventListener('change', arrangeHeader);

  /* theme.js has already applied the theme, so this only updates the button. */
  applyTheme($root.attr('data-theme'));

  $themeButton.on('click', function () {
    const theme = $root.attr('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    storage.write(storage.KEYS.theme, theme);
  });

  $menuButton.on('click', function () {
    setMenu($(this).attr('aria-expanded') !== 'true');
  });

  $(document).on('keydown', function (event) {
    if (event.key === 'Escape' && $menuButton.attr('aria-expanded') === 'true') {
      setMenu(false);
      $menuButton.trigger('focus');
    }
  });
});
