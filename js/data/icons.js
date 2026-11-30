/*
 * icons.js
 * Purpose: stores the small line icons and the bridge artwork used on How It Works.
 * They are kept in JavaScript (not separate SVG files) so that they work when the
 * site is opened without a server and can change colour with the chosen theme.
 * Credit: icon shapes are based on Lucide (https://lucide.dev), ISC licence.
 */
window.MentorBridge = window.MentorBridge || {};

MentorBridge.icons = {
  'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'menu': '<path d="M4 6h16M4 12h16M4 18h16"/>',
  'moon': '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  'close': '<path d="M18 6 6 18M6 6l12 12"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7M19 12H5"/>',
  'briefcase': '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  'graduation': '<path d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 3 9 3 12 0v-5M22 10v6"/>',
  'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10"/>',
  'message': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  'growth': '<path d="M22 7 13.5 15.5 8.5 10.5 2 17M16 7h6v6"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  'alert': '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  'pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
  'heart': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  'restart': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5"/>'
};

/* Returns the SVG markup for one decorative icon. */
MentorBridge.icon = function (name) {
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    MentorBridge.icons[name] + '</svg>';
};

MentorBridge.artwork = {
  spanBuilt: '<svg class="span-built" viewBox="0 0 276 176" aria-hidden="true" focusable="false">' +
    '<path class="span-hangers" d="M23 47.5V132M46 70.0V132M69 87.5V132M92 100.0V132M115 107.5V132M138 110.0V132M161 107.5V132M184 100.0V132M207 87.5V132M230 70.0V132M253 47.5V132"/>' +
    '<path class="span-cable" d="M0 20Q138 200 276 20"/>' +
    '<path class="span-solid" d="M0 132h276v12H0zM0 8h6v168H0zM270 8h6v168h-6z"/></svg>',
  spanEmpty: '<svg class="span-empty" viewBox="0 0 276 176" aria-hidden="true" focusable="false">' +
    '<path d="M4 138H272"/></svg>',
  traveller: '<svg viewBox="0 0 28 56" aria-hidden="true" focusable="false">' +
    '<circle class="traveller-dark" cx="14" cy="9" r="9"/>' +
    '<path class="traveller-coat" d="M3 44V31C3 17 25 17 25 31V44Z"/>' +
    '<path class="traveller-legs" d="M9 43V56M19 43V56"/></svg>'
};
