function onEditKeydown(e){
  if (!e.target.classList.contains('edit')) return;
  if (e.key === 'Enter') finishEdit(true);
  if (e.key === 'Escape') finishEdit(false);
}
