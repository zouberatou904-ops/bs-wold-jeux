/* BS WOLD Jeux — affiche le logo BS COIN à côté des montants */
window.coinEl = function(text, size){
  var s = document.createElement("span");
  s.style.cssText = "display:inline-flex;align-items:center;gap:" + Math.round(size/3) + "px;vertical-align:middle";
  var i = document.createElement("img");
  i.src = "bscoin.png"; i.alt = ""; i.width = size; i.height = size; i.style.cssText = "border-radius:50%;flex:none";
  s.append(i, document.createTextNode(text));
  return s;
};
