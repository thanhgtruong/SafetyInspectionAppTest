// returns a click listener for one start-screen mode button
function onModeClick(b){
  return () => setMode(b.dataset.mode);
}
