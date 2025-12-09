let score=0;
let lastRnd=0;
next()
document.querySelector("img").addEventListener("click",function () {
   
    score++
    document.querySelector(".score h3 span").innerText=score
    getRandom();


})
function next() {
   
    
    if (score>=20) {
      alert("oyun bitdi");
      score = 0;
      next();
        
    }
    else{
setTimeout(()=>{
    getRandom()
    next();

},2000-(score *8))

    }
    
}
function getRandom() {
    let rnd=Math.floor(Math.random() * 8)
    if (rnd==lastRnd) {
        const img=document.querySelectorAll(".box")[rnd].append(img);
        
    }
    
}

