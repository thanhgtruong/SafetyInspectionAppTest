// mode is 'edit' (add, rename, delete) or 'check' (tick off sub-items)
function setMode(mode){
  state.mode = mode;
  state.editing = null;
  document.body.dataset.mode = mode;
  $('start').hidden = true;
  $('app').hidden = false;
  route();
}
