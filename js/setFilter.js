function setFilter(f){
  state.filter = f;
  document.querySelectorAll('.filt').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
}
