function onUndoClick(){
  const lastDeleted = state.lastDeleted;
  if (!lastDeleted) return;
  const p = pathTo(lastDeleted.parentId);
  if (p) {
    const parent = p[p.length - 1];
    if (lastDeleted.batch) parent.children = lastDeleted.batch;
    else parent.children.splice(lastDeleted.index, 0, lastDeleted.item);
  }
  state.lastDeleted = null; $('equipmentBox').hidden = true; save(); render();
}
