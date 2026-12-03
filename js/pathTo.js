// path from root to the item with this id, e.g. [root, Weekend trip, Pack bags]
function pathTo(id, n = state.root, trail = []){
  const here = [...trail, n];
  if (n.id === id) return here;
  for (const c of n.children) { const p = pathTo(id, c, here); if (p) return p; }
  return null;
}
