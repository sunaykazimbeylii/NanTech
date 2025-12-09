
var filmler=[
    {
        ad:"Limitless",
        sekil:"film8.jpg",
        cat:"film"
    },
    {
        ad:"InTime",
        sekil:"film9.jpg",
        cat : "film"
    },
    {
        ad:"Se7en",
        sekil:"films3.jpg",
        cat:"film"
    },
    {
        ad:"Lupin",
        sekil:"film11.jpg",
        cat:"film"
    },
  
    {
      ad:"Red Notice",
      sekil:"film13.jpg",
      cat:"film"
    },
    {
      ad:"Fracture",
      sekil:"film2.jpg",
      cat:"film"
    },
    {
      ad:"Inception",
      sekil:"film10.jpg",
      cat:"film"
    },
    {
      ad:"Gone Girl",
      sekil:"film6.jpg",
      cat:"film"
    },
    {
      ad:"Arrow",
      sekil:"tv2.jpg",
      cat:"serial"
  },
  {
      ad:"Shadow Hunters",
      sekil:"tv1s.jpg",
      cat : "serial"
  },
  {
      ad:"The Orginals",
      sekil:"tv4.jpg",
      cat:"serial"
  },
  {
      ad:"The Crown",
      sekil:"tv10s.jpg",
      cat:"serial"
  },

  {
    ad:"lucifer",
    sekil:"tv9.jpg",
    cat:"serial"
  },
  {
    ad:"Manifest",
    sekil:"tv10.jpg",
    cat:"serial"
  },
  {
    ad:"Life",
    sekil:"tv12.jpg",
    cat:"serial"
  },
  {
    ad:"Foundation",
    sekil:"tv11.jpg",
    cat:"serial"
  },
  {
    ad:"Nemo",
    sekil:"cf9.jpg",
    cat:"cartoon"
},
{
    ad:"Toy Story",
    sekil:"cf10.jpg",
    cat : "cartoon"
},
{
    ad:"Poli",
    sekil:"cf6.jpg",
    cat:"cartoon"

},
{
    ad:"Penguins",
    sekil:"cf13.jpg",
    cat:"cartoon"

},

{
  ad:"Frozen",
  sekil:"cf8.jpg",
  cat:"cartoon"

},
{
  ad:"Garfield",
  sekil:"cf7.jpg",
  cat:"cartoon"

},
{
  ad:"Tangled",
  sekil:"cf4.jpg",
  cat:"cartoon"

},
{
  ad:"Winx",
  sekil:"cf5.jpg",
  cat:"cartoon"
}
 
   
]
var readmore=[
  { 
    id:1,
    sekil:"film8.jpg",
    video:"LIMITLESS Season 1 TRAILER 2015 ¦ New CBS Series First Look HD.mp4",
    melumat:"A mysterious pill that enables the user to access 100% of his brain's abilities transforms a struggling writer into a financial wizard, but it also puts him in a new world with many dangers.",
    director:"Neil Burger",
    writer:"Leslie Dixon Alan Glynn",
    stars:"Bradley Cooper Anna Friel Abbie Cornish"
  },
 
  { 
  id:2,
  sekil:"film9.jpg",
  video:"IN TIME _ International Trailer.mp4",
  melumat:"In a future where people stop aging at 25, but are engineered to live only one more year, having the means to buy your way out of the situation is a shot at immortal youth. Here, Will Salas finds himself accused of murder and on the run with a hostage - a connection that becomes an important part of the way against the system.",
  director:"Andrew Niccol",
  writer:"Andrew Niccol",
  stars:"Justin Timberlake Amanda Seyfried Cillian Murphy"
  },
  { 
  id:3,
  sekil:"films3.jpg",
  video:"Se7en  (1995) - Trailer HD Remastered.mp4",
  melumat:"Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.",
  director:"David Fincher",
  writer:"Andrew Kevin Walker",
  stars:"Morgan FreemanBrad PittKevin Spacey"
  },
  {
   id:4, 
  sekil:"film11.jpg",
  video:"Lupin _ Official Trailer _ Netflix.mp4",
  melumat:"Inspired by the adventures of Arsène Lupin, gentleman thief Assane Diop sets out to avenge his father for an injustice inflicted by a wealthy family.",
  director:"George Kay",
  writer:"George Kay",
  stars:"Omar SyLudivine SagnierSoufiane Guerrab"
  },

]
  
$(".collapse .btn").click(function () {
  $(".modalsign").show()
})
$(".btn2").click(function () {
$(".modalsign").hide()

})
for (let i = 0; i < filmler.length; i++) 
 {
    document.querySelector(".boyuk .carusel").innerHTML += `
    <div class="box" cat="${filmler[i].cat}">
    <img src="${filmler[i].sekil}" alt="">
    <div class="hover">
      <div class="div1">18+</div>
      <h1 class="text-h1">${filmler[i].ad}</h1>
      <p>Dram | Aksiyon | Gerilim</p>
      <a class="rm1" href="#" onclick="readm(${i})">Read more 
      <i class="fa-solid fa-angle-right"  ></i>
      </a>
      <i class="lv3 fa-regular fa-heart" onclick="sebet(${i})"></i>
    </div>
  </div>
    `
}

document.querySelectorAll(".carusel .box").forEach(y => {
   if (y.getAttribute("cat") == "film" ) {
       y.style.display="block"
   }
   else{
       y.style.display="none"
   }
});

    document.querySelectorAll(".menut li").forEach(i=> {
      i.addEventListener("click",function () {
          document.querySelectorAll(".carusel .box").forEach(y => {
            console.log(y.getAttribute("cat"));
             if (i.getAttribute("class")==y.getAttribute("cat")) {
                 y.style.display="block"
             }
             else{
                 y.style.display="none"
             }
             
          });
             
         })
     ;
      });
     document.querySelector(".lv2").onclick=()=>{
    document.querySelector(".favorite").classList.toggle("favorite-show")
     }
  
     document.querySelector(".btn4").addEventListener("click",function () {
    document.querySelector(".favorite").classList.toggle("favorite-show")
     })
 
 
   function sebet(i) {
      document.querySelector(".favorite ul").innerHTML += `
      <li><img src="${filmler[i].sekil}" alt="">
      <h3>${filmler[i].ad}</h3>
      <span class="span1">Dram|Suç</span>
      <span class="span2"><i class="fa-solid fa-star"></i>8.0</span>
      <i class="fa-solid fa-xmark"></i>
      <a class="rm2" href="#">Read more <i class="fa-solid fa-angle-right"></i></a>
      </li>
      <hr>
      `
   }
   var deyer;
   document.querySelector(".form-control").addEventListener("keyup",function () {
    deyer=document.querySelector(".form-control").value
    document.querySelectorAll(".text-h1").forEach(c => {
      if (c.innerText.toLowerCase().includes(deyer.toLowerCase())) {
        c.parentElement.parentElement.style.display="blcok"
      }
      else{
        c.parentElement.parentElement.style.display="none"

      }
    });
    
   })

function readm(i) {
  document.querySelector(".readmore").style.display="flex"
  document.querySelector(".readmore").innerHTML += `
  <div class="rm-img"> <img src="${readmore[i].sekil}" alt=""></div>
  <div class="rm-video"> <video controls src="${readmore[i].video}"></video></div>
  <div class="rm-info">
    <p>${readmore[i].melumat}</p>
    <ul>
      <li><span>Director</span> <h6>${readmore[i].director}</h6></li>
      <hr>
      <li><span>Writers</span> <h6>${readmore[i].writer}</h6></li>
      <hr>
      <li><span>Stars</span> <h6>${readmore[i].stars}</h6></li>
    </ul>
  </div>
  <i class="fa-solid fa-x "></i>
  `
  
}


$("body").on("click",".fa-x",function () {
    $(".readmore").hide()
  })