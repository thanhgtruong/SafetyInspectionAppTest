window.addEventListener('hashchange', route);
$('f').addEventListener('submit', onAddSubmit);
list.addEventListener('click', onListClick);
list.addEventListener('keydown', onEditKeydown);
list.addEventListener('focusout', onEditFocusout);
$('equipment').addEventListener('click', onCrumbsClick);
$('back').addEventListener('click', onBackClick);
document.querySelectorAll('.filt').forEach(b => b.addEventListener('click', onFilterClick(b)));
$('clear').addEventListener('click', onClearClick);
$('undo').addEventListener('click', onUndoClick);
document.querySelectorAll('#start [data-mode]').forEach(b => b.addEventListener('click', onModeClick(b)));
$('switch').addEventListener('click', onSwitchClick);

// installable app (PWA)
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();               // keep the prompt for our own Install button
  state.installPrompt = e;
  $('install').hidden = false;
});
window.addEventListener('appinstalled', () => {
  state.installPrompt = null;
  $('install').hidden = true;
});
$('install').addEventListener('click', onInstallClick);
registerSW();

showStart();   // the user chooses Edit or Check mode first; setMode() then calls route()
