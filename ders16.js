// let duyme = document.querySelector('button')
// duyme.addEventListener("click", function () {


//     if (document.querySelector('input').value == "") {
//         alert('adi doldurun')
//     }
//     else {
//         document.querySelector('ul').innerHTML += `<li>${document.querySelector('input').value} </li>`
//         document.querySelector('input').value = ""

//     }

// })


// duyme.document.querySelector('button')
// duyme.addEventListener("click", function () {
//     console.log();
// document.querySelector('div').style.width=document.querySelector(".inpt1").value +"px"
// document.querySelector('div').style.height=document.querySelector('.inpt2').value +"px"




// })



// document.querySelector('.btn1').addEventListener("click", function () {
//     document.querySelector(".inpt3").value =
//         document.querySelector(".inpt1").value
//         *
//         document.querySelector(".inpt2").value
// })
// document.querySelector('.btn2').addEventListener("click", function () {
//     document.querySelector(".inpt3").value=
//     document.querySelector(".inpt1").value/
// document.querySelector(".inpt2").value
// })
// document.querySelector('.btn3').addEventListener("click", function () {
//     document.querySelector(".inpt3").value=
//  Number (document.querySelector(".inpt1").value)+
//  Number(document.querySelector(".inpt2").value)

// })
// document.querySelector('.btn4').addEventListener("click", function () {
//     document.querySelector(".inpt3").value=
// document.querySelector(".inpt1").value-
// document.querySelector(".inpt2").value

// })
document.querySelector('button').addEventListener("click",function(){
document.querySelector('table tbody').innerHTML +=
 `<tr>
 <td>${document.querySelector('.inp1').value} </td>
 <td>${document.querySelector('.inp2').value} </td>
 <td>${document.querySelector('.inp3').value} </td>
 <td>${document.querySelector('.inp4').value} </td>
 </tr> `
document.querySelector('.inp1').value=""
document.querySelector('.inp2').value=""
document.querySelector('.inp3').value=""
document.querySelector('.inp4').value=""



})



