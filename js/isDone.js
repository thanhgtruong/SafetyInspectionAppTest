// layer = which list the item sits in (main list = 1)
const isDone = (n, layer) => layer >= MAX_DEPTH ? !!n.done
  : n.children.length > 0 && n.children.every(c => isDone(c, layer + 1));
