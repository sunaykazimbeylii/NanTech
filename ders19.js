 var x=0
  var y=0
  function sag() { if (x==870) {
    document.querySelector(".boyuk").style.borderRightColor="red";
    
    
    
      }
      else{
      x+=30
      document.querySelector(".div2").style.marginLeft=x+"px"
    }
    
  }
  function sol() {
    if (x==-870) {
    document.querySelector(".boyuk").style.borderLeftColor="red";
    
    
    
    }
    else{
        x-=30
        document.querySelector(".div2").style.marginLeft=x+"px"
    }
    
    
  }
  function yuxari() {
    if (y==420) {
        document.querySelector(".boyuk").style.borderTopColor="red";
        
        }
        else{
            y+=30
            document.querySelector(".div2").style.marginBottom=y+"px"
        }
    
  }
  function asagi() {
    if (y==-420) {
    document.querySelector(".boyuk").style.borderBottomColor="red";
    
    
    
    }
    else{
        y-=30
        document.querySelector(".div2").style.marginBottom=y+"px"
    }
    
    
  }
   document.querySelector(".btn1").addEventListener("click", function(){
    document.querySelector(".boyuk").style.borderColor="black";
 
sag()

})
document.querySelector(".btn2").addEventListener("click", function(){
document.querySelector(".boyuk").style.borderColor="black";
sol()

})


document.querySelector(".btn3").addEventListener("click", function(){
document.querySelector(".boyuk").style.borderColor="black";

yuxari()

    

})

document.querySelector(".btn4").addEventListener("click", function(){
document.querySelector(".boyuk").style.borderColor="black";
asagi()


})

document.querySelector(".btn5").addEventListener("click", function(){
document.querySelector(".boyuk").style.borderColor="black";


sag()
yuxari()

})

document.querySelector(".btn6").addEventListener("click", function(){
document.querySelector(".boyuk").style.borderColor="black";

  sol()
  yuxari()

})

document.querySelector(".btn7").addEventListener("click", function(){
document.querySelector(".boyuk").style.borderColor="black";

  sag()
  asagi()

})
document.querySelector(".btn8").addEventListener("click", function(){
document.querySelector(".boyuk").style.borderColor="black";

 sol()
 asagi()
})
document.querySelector(".btn9").addEventListener("click", function(){
  x = 0;
  y = 0;

document.querySelector(".div2").style.marginBottom=y+"px"
document.querySelector(".div2").style.marginLeft=x+"px"

})
