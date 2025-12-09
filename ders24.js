var saat=0
var deq=0
var san=0
function funk() {
    san+=6;
   
    if (san%360==0) {
        deq+=6
        
    }
if (deq%360==0 && san%360==0) {
    saat+=30
    
}
document.querySelector(".saniye").style.transform=`rotate(${san}deg)`
document.querySelector(".deqiqe").style.transform=`rotate(${deq}deg)`
document.querySelector(".saat").style.transform=`rotate(${saat}deg)`
    
}

setInterval(funk,1000)