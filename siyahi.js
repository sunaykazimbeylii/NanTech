var baza=[
   {sekil:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA9eE3J-K86vW6UDXmR8h5GOa5b6Jv5R3_DA&usqp=CAU",
category:"cars"
   },

   { sekil:"https://img.freepik.com/free-vector/group-people-illustration-set_52683-33806.jpg",
   category:"people"

},
   { sekil:"https://thumbs.dreamstime.com/b/multiethnic-diverse-world-people-holding-hands-41494569.jpg",
   category:"people"
   },
  { sekil:"https://imageio.forbes.com/specials-images/imageserve/5d35eacaf1176b0008974b54/2020-Chevrolet-Corvette-Stingray/0x0.jpg?format=jpg&crop=4560,2565,x790,y784,safe&width=960",
   category:"cars"
   }


]
baza.forEach(x=> {
    document.querySelector(".items").innerHTML+=
    `<div  class="item" cat=${x.category}>
    <img src=" ${x.sekil}"></img>
  </div>
    `
}); 
 document.querySelectorAll("button").forEach(b => {
 b.addEventListener("click",function () {
     document.querySelectorAll(".items .item").forEach(y => {
        if (b.getAttribute("class")==y.getAttribute("cat") || b.getAttribute("class")=="all" ) {
            y.style.display="block"
            
        }
        else{
            y.style.display="none"
        }
        
     });
        
    })
;
 });
