// navigation uses #itemId so the browser Back button works
function go(id){ location.hash = id === 'root' ? '' : '#' + id; if (id === 'root') route(); }
