// show the start screen where the user picks Edit or Check mode
function showStart(){
  state.mode = null;
  state.editing = null;
  delete document.body.dataset.mode;
  document.title = 'Select Mode';
  $('app').hidden = true;
  $('equipmentBox').hidden = true;
  $('start').hidden = false;
  $('start').querySelector('[data-mode]').focus();
}
