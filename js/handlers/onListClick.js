// open / toggle / rename / delete
function onListClick(e){
  const el = e.target.closest('[data-act]'); if (!el) return;
  const items = current().children, id = el.closest('li').dataset.id, i = items.findIndex(x => x.id === id);
  if (i < 0) return;
  const act = el.dataset.act, edit = state.mode === 'edit';
  if (act === 'open') { if (pathTo(state.currentId).length < MAX_DEPTH) go(id); return; }
  // ticking is for check mode; rename and delete are for edit mode
  if (act === 'toggle' ? edit : !edit) return;
  if (act === 'toggle') { if (pathTo(state.currentId).length < MAX_DEPTH) return; items[i].done = !items[i].done; }
  if (act === 'edit') state.editing = id;
  if (act === 'del') {
    const total = countAll(items[i]);
    state.lastDeleted = {parentId: state.currentId, item: items[i], index: i};
    items.splice(i, 1);
    showEquipmentBox(total ? `Deleted with ${total} item${total === 1 ? '' : 's'} inside` : 'Item deleted');
  }
  save(); render();
}
