let a=0;
function funk(max,i) {
  const cur=parseInt(document.querySelectorAll(".counter")[i].innerText);
  if (cur<max) {
    document.querySelectorAll(".counter")[i].innerText=cur+1;

    
  }

  
}
document.querySelectorAll(".counter").forEach((c,i) => {
  const max =c.getAttribute("max")
  setInterval(function () {
    funk(max,i)
    
  },2000/max*8)
  
});
