var array=[
   ' https://startbootstrap.github.io/startbootstrap-agency/assets/img/portfolio/1.jpg',
   ' https://startbootstrap.github.io/startbootstrap-agency/assets/img/portfolio/2.jpg',
   ' https://startbootstrap.github.io/startbootstrap-agency/assets/img/portfolio/3.jpg'

]
for (let i = 0; i < array.length; i++) {
    document.querySelector(".items").innerHTML+=`
    <img onclick=" bir(${i})" src="${array[i]}">
    `
    
    
}

function bir(i) {
    document.querySelector(".ust").style.display="block"
      document.querySelector(".ust").innerHTML+=
    `<img src=" ${array[i]}">
        
       `
    //    document.querySelector("button").addEventListener("click",function () {
    //  document.querySelector(".ust").style.display="none"})
}






// document.querySelectorAll(".items img").forEach(x => {
//     x.addEventListener("click",function () {
//         document.querySelector(".ust").style.display="block"
//         document.querySelector(".ust").innerHTML+=
//         `<img src=" ${x.src}">
        
//         `
        
//     })
    
// });
// document.querySelector("button").addEventListener("click",function () {
//         document.querySelector(".ust").style.display="none"
        
    
    
// })
