function finishEdit(commit){
  const ed = list.querySelector('.edit'); if (!ed || !state.editing) return;
  const item = current().children.find(x => x.id === state.editing);
  const v = ed.value.trim();
  if (commit && item && v) item.text = v;
  state.editing = null; save(); render();
}
