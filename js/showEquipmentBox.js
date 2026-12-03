function showEquipmentBox(msg){
  $('tmsg').textContent = msg; $('equipmentBox').hidden = false;
  clearTimeout(state.equipmentBoxTimer); state.equipmentBoxTimer = setTimeout(() => $('equipmentBox').hidden = true, 6000);
}
