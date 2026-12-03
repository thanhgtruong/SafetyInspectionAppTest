// returns a click listener for one filter button
function onFilterClick(b){
  return () => { setFilter(b.dataset.f); render(); };
}
