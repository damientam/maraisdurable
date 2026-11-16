// Petition reminder: shown once per visit after 60 seconds of visible reading time,
// counted across pages. Uses sessionStorage only (erased when the browser closes).
(function () {
  var DELAY = 60, KEY_TIME = 'md-time', KEY_DONE = 'md-petition-done';
  var store;
  try { store = window.sessionStorage; store.getItem(KEY_DONE); } catch (e) { return; }
  if (store.getItem(KEY_DONE)) return;
  var d = document.createElement('dialog');
  if (typeof d.show !== 'function') return;

  var seconds = parseInt(store.getItem(KEY_TIME), 10) || 0;
  var timer = setInterval(function () {
    if (document.hidden) return;
    seconds += 1;
    store.setItem(KEY_TIME, String(seconds));
    if (seconds >= DELAY) { clearInterval(timer); open(); }
  }, 1000);

  function open() {
    if (store.getItem(KEY_DONE)) return;
    d.className = 'rappel-petition';
    d.setAttribute('aria-labelledby', 'rappel-titre');
    d.innerHTML =
      '<button type="button" class="rappel-fermer" aria-label="Fermer">&times;</button>' +
      '<p class="rappel-titre" id="rappel-titre">Signez la pétition</p>' +
      '<p>Pas d&rsquo;éoliennes industrielles dans le Parc naturel régional du Marais poitevin. ' +
      'Chaque signature compte.</p>' +
      '<p class="rappel-actions"><a class="bouton bouton--plein" href="petition.html#signer">Signer la pétition</a> ' +
      '<button type="button" class="rappel-plus-tard">Plus tard</button></p>';
    document.body.appendChild(d);
    function close() { store.setItem(KEY_DONE, '1'); d.close(); }
    d.querySelector('.rappel-fermer').addEventListener('click', close);
    d.querySelector('.rappel-plus-tard').addEventListener('click', close);
    d.querySelector('a').addEventListener('click', function () { store.setItem(KEY_DONE, '1'); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    // show() moves focus into the dialog; give it back so a reader typing or scrolling is not interrupted.
    var previous = document.activeElement;
    d.show();
    if (previous && previous !== document.body && previous.focus) previous.focus();
    else if (d.contains(document.activeElement)) document.activeElement.blur();
  }
})();
