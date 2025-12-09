// document.querySelector("button").addEventListener("mouseover", function() {
//   alert("salamlar")
  
// })
// var aydin_a={
// yas:"18",
// kisi:true,
// qrup:"tk-101",
// kurs:2,
// fakulte:"tetbiq"


// }
// document.write(aydin_a.fakulte+"")
// delete aydin_a.fakulte;
// document.write(aydin_a.fakulte+"")
//  var a=prompt("ededi daxil edin"+"")
//  if (a%2!=0) {
//   alert("tek ededdir")
//  }
//  else{
//   alert("tek eded deyil")
//  }
// for (let i = 1; i < 30; i++) {
//  if ((i%3)!=0) continue;
 
//  {
//    document.write(i+"")
  
//  }
  
// }
$.get("https://localhost:44367/api/home",res=>{
  console.log(res);
$(res).each(function () {
  $("table").append(`<tr><td>${this.user1Name} </td> <td>${this.user1Surname}</td> <td><button id="delete" class="${this.user1Id}"><i class="fa-solid fa-trash"></i></button></td><td><button class="read" id="${this.user1Id}"><i class="fa-solid fa-eye"></i></button></td> <td><button class="edit-btn" id="${this.user1Id}"><i class="fa-solid fa-pen"></i></button></td>  </tr>`)
})

})
//delete
var id;
var setir;
$("body").on("click","#delete",function () {
   id = $(this).attr("class")
  console.log(id);
   setir =$(this).parents("tr")
  $(".tesdiq").show()
  
})
$(".xeyr").click(function () {
  $(".tesdiq").hide()
})

 $(".beli").click(function () {
  $(".tesdiq").hide()
  setir.remove();
  $.ajax({
    url:"https://localhost:44367/api/home/" +id,
    type:"Delete",
    succes:function (x) {
     console.log(x);
    },
    error:function (x) {
      console.log(x);
     }
  
  })
 })

 //readmore
var id;
 $("body").on("click",".read",function () {
  id = $(this).attr("id")
  $(".addpg ").show()
  $.get("https://localhost:44367/api/home/"+id,res=>{
      $(".addpg").html(`
        <p>${res.user1Name} </p>
        <p>${res.user1Surname}</p>
        <p>${res.user1Age} </p>
        <p>${res.user1City} </p>`)
  })
  
  })


  //add
 $(".add").click(function () {
  let User={
   "User1Name":$('.ad').val(),
   "User1Surname":$('.soyad').val(),
   "User1Age":$('.yas').val(),
   "User1City":$('.seher').val()
  }
  $.ajax({
    url:"https://localhost:44367/api/home",
    type:"Post",
    data:JSON.stringify(User),
    contentType:"application/json",
    succes:function (x) {
     console.log(x);
    },
    error:function (x) {
      console.log(x);
     }
  
  })
 })



 //edit
    $("body").on("click",".edit-btn",function () {
     id = $(this).attr("id")
      console.log(id);
      $(".editpg").show();
      $.get("https://localhost:44367/api/home/"+id,res=>{
        $(".edit-ad").val(res.user1Name)
        $(".edit-soyad").val(res.user1Surname)
        $(".edit-yas").val(res.user1Age)
        $(".edit-seher").val(res.user1City)
  
    })

    })

    $(".editet").click(function () {

      let Useredit={
       "User1Name":$('.edit-ad').val(),
       "User1Surname":$('.edit-soyad').val(),
       "User1Age":$('.edit-yas').val(),
       "User1City":$('.edit-seher').val()
      }
      $.ajax({
        url:"https://localhost:44367/api/home/"+id,
        type:"Put",
        data:JSON.stringify(Useredit),
        contentType:"application/json",
        succes:function (x) {
         console.log(x);
        },
        error:function (x) {
          console.log(x);
         }
      
      })
      $(".editpg").hide();
     })
    