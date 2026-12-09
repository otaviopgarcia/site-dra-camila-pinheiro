(function(){
  var tr=document.getElementById("tr");
  if(!tr)return;
  var p=document.querySelector(".nv.p"),n=document.querySelector(".nv.n");
  p.addEventListener("click",function(){tr.scrollBy({left:-340,behavior:"smooth"})});
  n.addEventListener("click",function(){tr.scrollBy({left:340,behavior:"smooth"})});
})();
