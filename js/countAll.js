const countAll = n => n.children.reduce((s, c) => s + 1 + countAll(c), 0);
