function onClearClick(){
  if (state.mode !== 'edit') return;
  const cur = current(), layer = pathTo(state.currentId).length, n = cur.children.filter(i => isDone(i, layer)).length;
  state.lastDeleted = {parentId: state.currentId, batch: cur.children.slice()};
  cur.children = cur.children.filter(i => !isDone(i, layer));
  showEquipmentBox(`Cleared ${n} done item${n === 1 ? '' : 's'}`);
  save(); render();
}
