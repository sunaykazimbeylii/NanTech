
var a=0         
function ireli() {
    if (a==document.querySelectorAll('.div2 img').length-1) {
        a=0
        
    }
    
    else{
        a++
    }
    document.querySelector(".div1 img").src=document.querySelectorAll(".div2 img")[a].src
    
}
function geri() {
    if (a==0) {
        a=document.querySelectorAll('.div2 img').length-1
        
    }
    
    else{
        a--
    }
    document.querySelector(".div1 img").src=document.querySelectorAll(".div2 img")[a].src
    
}
document.querySelectorAll(".div2 img").forEach(i => {
    i.addEventListener("click",function () {
        document.querySelector(".div1 img").src=i.src
        
    })
    
});
document.querySelector(".btn2").addEventListener("click",function () {
   ireli()
})
document.querySelector(".btn1").addEventListener("click",function () {
   geri()
})
setInterval(ireli,3000)



