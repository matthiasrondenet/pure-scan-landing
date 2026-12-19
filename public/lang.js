// The pages are pre-rendered in English: hide them for French readers until the app has
// swapped the copy, so the wrong language never flashes. Same rule as detectLang in i18n.tsx.
(function () {
  var saved = null;
  try {
    saved = localStorage.getItem('pure-scan-landing-lang');
  } catch {
    // Storage can be blocked.
  }
  var languages =
    navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
  var french =
    saved === 'fr' || saved === 'en'
      ? saved === 'fr'
      : languages.some(function (l) {
          return l.toLowerCase().indexOf('fr') === 0;
        });
  if (french) document.documentElement.classList.add('lang-pending');
  // Never leave the page blank if the app fails to load.
  setTimeout(function () {
    document.documentElement.classList.remove('lang-pending');
  }, 3000);
})();
