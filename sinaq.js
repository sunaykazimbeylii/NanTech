document.querySelector(".Modal-show").addEventListener("click",function () {
    document.querySelector(".ust").style.display="block"
    

})
document.querySelector(".Add").addEventListener("click",function () {
   document.querySelector("table tbody").innerHTML+=
    `
<tr>
<td>${document.querySelectorAll("tbody tr").length+1}</td>
<td >${document.querySelector(".ad").value}</td>
<td >${document.querySelector(".soyad").value}</td>
<td >${document.querySelector(".yas").value}</td>
</tr>

    `
    document.querySelector(".ust").style.display="none"
    document.querySelectorAll(".div1 input").forEach(x => {
        x.value=""
        
    });
    
})
var y;
document.querySelector(".axtar").addEventListener("keyup",function () {
y=document.querySelector(".axtar").value
document.querySelectorAll("tbody tr").forEach(z => {
    if (z.innerHTML.toLowerCase().includes(y.toLowerCase())) {
        z.style.display = ""
         
     }
     else{
        z.style.display="none"
         
     }
    
});
    
})