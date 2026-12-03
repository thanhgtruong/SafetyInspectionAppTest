function load(){
  try {
    const t = JSON.parse(localStorage.getItem(KEY));
    if (t && t.id === 'root') return t;
    // migrate from the first version (a flat array)
    const old = JSON.parse(localStorage.getItem('my-list-items'));
    if (Array.isArray(old)) return {id: 'root', text: 'Safety Inspection App', done: false, children: old.map(i => ({...i, children: []}))};
  } catch {}
  return null;
}
