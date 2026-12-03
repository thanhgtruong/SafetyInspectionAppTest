function render(flip){
  const path = pathTo(state.currentId), cur = path[path.length - 1], isRoot = cur.id === 'root';
  const edit = state.mode === 'edit';
  const items = cur.children, atLimit = atLimitFor(path), layer = path.length;
  const canTick = atLimit && !edit;   // sub-items are ticked off in check mode only

  document.title = isRoot ? 'Select Mode' : cur.text;
  $('title').textContent = cur.text;
  $('back').hidden = isRoot;
  $('modelabel').textContent = edit ? 'Edit mode' : 'Check mode';
  $('sub').textContent = edit
    ? (isRoot ? 'Type something and press Enter to add it.'
      : atLimit ? `Add the steps for “${cur.text}”.`
      : `Inside “${cur.text}”. Add items here, and click one to open it.`)
    : (isRoot ? 'Open an item to check off what’s inside.'
      : atLimit ? `Tick these off. “${cur.text}” is crossed off when they're all done.`
      : `Inside “${cur.text}”. Click an item to open it.`);
  $('hint').textContent = (edit
    ? 'Click an item to open it. Use ✎ to rename and × to delete.'
    : 'Open an item and tick off what’s done. An item is crossed off once everything inside it is done.')
    + ' Everything is saved in this browser.';
  $('equipment').innerHTML = isRoot ? '' : path.map((n, i) => i === path.length - 1
    ? `<span class="here" aria-current="page">${esc(n.text)}</span>`
    : `<a href="#${n.id === 'root' ? '' : esc(n.id)}" data-go="${esc(n.id)}">${esc(n.text)}</a><span class="sep">›</span>`).join('');

  const done = i => isDone(i, layer);
  const shown = items.filter(i => state.filter === 'all' || (state.filter === 'done') === done(i));
  const emptyText = items.length ? 'Nothing here.'
    : !edit ? 'Nothing to check here yet.'
    : isRoot ? 'Your list is empty. Add your first item above.' : 'Nothing inside yet. Add the first item above.';
  list.innerHTML = shown.length ? shown.map(i => {
    const n = i.children.length, total = countAll(i), left = i.children.filter(c => !isDone(c, layer + 1)).length, d = done(i);
    return `
    <li class="${d ? 'done' : ''}" data-id="${esc(i.id)}">
      ${canTick
        ? `<button class="chk" data-act="toggle" aria-label="${d ? 'Mark not done' : 'Mark done'}"><span>${d ? '✓' : ''}</span></button>`
        : `<span class="status">${d ? '✓ Done' : ''}</span>`}
      ${state.editing === i.id
        ? `<input class="edit" value="${esc(i.text)}" aria-label="Rename item">`
        : (atLimit
          ? `<span class="open leaf"><span class="t">${esc(i.text)}</span></span>`
          : `<button class="open" data-act="open" aria-label="Open ${esc(i.text)}">
             <span class="t">${esc(i.text)}</span>
             <span class="meta">
               ${n ? `<span class="badge" title="${total} item${total === 1 ? '' : 's'} inside"><b>${left}/${n}</b><span>to do</span></span>` : '<span class="badge">Empty</span>'}
               <span class="arrow" aria-hidden="true">›</span>
             </span>
           </button>`) +
          (edit ? `<button class="icon" data-act="edit" aria-label="Rename">✎</button>` : '')}
      ${edit ? `<button class="icon del" data-act="del" aria-label="Delete">×</button>` : ''}
    </li>`}).join('')
    : `<li class="empty">${emptyText}</li>`;

  const left = items.filter(i => !done(i)).length;
  $('count').textContent = `${left} to do · ${items.length - left} done`;
  $('f').hidden = !edit;
  $('clear').hidden = !edit || !items.some(done);
  if (flip) { const p = $('pad'); p.classList.remove('flip'); void p.offsetWidth; p.classList.add('flip'); }
  const ed = list.querySelector('.edit');
  if (ed) { ed.focus(); ed.setSelectionRange(ed.value.length, ed.value.length); }
}
