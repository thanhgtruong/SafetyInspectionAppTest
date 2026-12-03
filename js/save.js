function save(){ try { localStorage.setItem(KEY, JSON.stringify(state.root)); } catch {} }
