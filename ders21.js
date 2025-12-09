let baza=[
    { sekil:"https://startbootstrap.github.io/startbootstrap-agency/assets/img/portfolio/1.jpg",
    basliq:"Threads",
    aciqlama:"Illustration"

    },
    { sekil:"https://startbootstrap.github.io/startbootstrap-agency/assets/img/portfolio/2.jpg",
    basliq:"Explore",
    aciqlama:"Graphic Design"

    },
    { sekil:"https://startbootstrap.github.io/startbootstrap-agency/assets/img/portfolio/3.jpg",
    basliq:"Finish",
    aciqlama:"Identity"

    }
]
// for (let i = 0; i < baza.length; i++) {
    
//     document.querySelector(".items").innerHTML+=
//    `<div class="item"> 
//    <img src="${baza[i].sekil}"> 
//    <h1>${baza[i].basliq}</h1>
//    <p>${baza[i].aciqlama}</p>
//    </div>
   
//    `
    
// }
var sira=0
document.querySelector("button").addEventListener("click",function () {
    document.querySelector(".items").innerHTML+=
    `<div class="item"> 
    <img src="${baza[sira].sekil}"> 
    <h1>${baza[sira].basliq}</h1>
    <p>${baza[sira].aciqlama}</p>

    </div>
    
    `
    sira++
    
})