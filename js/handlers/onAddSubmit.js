// add a new item to the list being viewed
function onAddSubmit(e){
  e.preventDefault();
  if (state.mode !== 'edit') return;
  const text = input.value.trim();
  if (!text) return;
  current().children.push(node(text));
  input.value = '';
  if (state.filter === 'done') setFilter('all');
  save(); render();
}
