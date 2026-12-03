function route(){
  const id = location.hash.slice(1) || 'root';
  const p = pathTo(id);
  state.currentId = p && p.length <= MAX_DEPTH ? id : 'root';
  state.editing = null; setFilter('all');
  if (!state.mode) return;   // start screen is showing; render once a mode is picked
  render(true);
  if (state.mode === 'edit') input.focus();
}
