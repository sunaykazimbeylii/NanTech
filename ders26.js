// $(".item img").click(function () {
// $(".item1 img").attr("src",$(this).attr("src"))
// })

// $(".div1").each(function () {
//     $(this).click(function () {
//         $(this).css({"height":"100px","color":"red"}) 
//     })


// }) 
// $("button").click(function () {

//   if ($('input').val() == "") {
//     alert('adi doldurun')
//   }

//   else {
//     $("ul").append(`<li>${$("input").val()}</li> `);
//     $("input").val("")
//   }

// })
let a = 1
$(".elave-et").click(function () {
  $(".modal").show()
  $(".btn1").click(function () {
    $('table tbody').append(
      `<tr> 
     <td>${a += 1}</td>
    <td>${$('.inp1').val()} </td>
    <td>${$('.inp1').val()} </td>
    <td>${$('.inp2').val()} </td>
    <td><i class="fa-solid fa-pen"></i> </td>
    <td><i class="fa-solid fa-trash"></i></td>
    </tr> `)

  })
})

let t;
$("tbody").on("click",".fa-trash", function () {
   $(".delete").show()
  t = $(this).parents('tr')
})
$(".beli").click(function () {
  $(t).remove()
  $(".delete").hide()
})
$(".xeyr").click(function () {
  $(".delete").hide()
})

$(".fa-xmark").click(function () {
  $(".modal").hide()

})
$("tbody").on("click",".fa-pen",function () {
  var tr=$(this).closest("tr")
  $(".inp4").val(tr.find("td:eq(1)").text())
  $(".inp5").val(tr.find("td:eq(2)").text())
  $(".inp6").val(tr.find("td:eq(3)").text())
   $(".correction1").show()

   $(".duzelis-et").click(function () {
    
    var a=$(".inp4").val()
    var b=$(".inp5").val()
    var c=$(".inp6").val()
   tr.find("td:eq(1)").text(a)
   tr.find("td:eq(2)").text(b)
   tr.find("td:eq(3)").text(c)
   $(".correction1").hide()
   })


})

$(".fa-xmark").click(function () {
  $(".correction1").hide()
})
