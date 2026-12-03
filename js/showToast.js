function showToast(msg){
  $('tmsg').textContent = msg; $('toast').hidden = false;
  clearTimeout(state.toastTimer); state.toastTimer = setTimeout(() => $('toast').hidden = true, 6000);
}
