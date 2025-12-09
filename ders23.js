document.querySelector("button").addEventListener("click",function () {
   if ( document.querySelector("input").getAttribute("text")=="password")
   {
    document.querySelector("input").setAttribute("type", "text")
   }
   
   else{
    document.querySelector("input").setAttribute("type", "password")

   }
})