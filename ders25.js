// array = [
//     {
//         sekil: "https://kontakt.az/media/catalog/product/cache/f7ddf56c9575d0bd144936c69d08ce67/t/m/tm-dg-sbp-1105-sm-2523.png",
//         h1: "iPhone 15 Pro Max 1 TB Natural",
//         span: "5.199,99 ₼",
//         h3: "4.799,99 ₼",
//         button: "Sebete at"
//     },
//     {
//         sekil: "https://kontakt.az/media/catalog/product/cache/f7ddf56c9575d0bd144936c69d08ce67/t/m/tm-dg-sbp-1105-sm-2560-1_1.png",
//         h1: "Samsung Galaxy S23 FE 8/256 GB (SM-S711) Cream",
//         span: "1.699,99 ₼",
//         h3: "1.649,99 ₼",
//         button: "sebete at"

//     },
//     {
//         sekil: "https://kontakt.az/media/catalog/product/cache/f7ddf56c9575d0bd144936c69d08ce67/n/e/new_project_-_2023-08-28t102456.921_1_1.png",
//         h1: "HUAWEI Nova 11 Pro 8/256 GB Green",
//         span: "1.199,99 ₼",
//         h3: "899,99 ₼",
//         button: "sebete at"

//     },
//     {
//         sekil: "https://kontakt.az/media/catalog/product/cache/af5adeb2067c0aba1e00926f461cb34e/8/1/816xgwuaaol._ac_sl1500_.png",
//         h1: "Qulaqlıq Audio-Technica Professional Studio Monitor ATH-M40X",
//         span: "349,99 ₼",
//         h3: "319,99 ₼",
//         button: "sebete at"

//     },

//     {
//         sekil: "https://kontakt.az/media/catalog/product/cache/f7ddf56c9575d0bd144936c69d08ce67/n/e/new_project_-_2023-09-05t153058.230.png",
//         h1: "Qulaqlıq Sony Earbuds WF-C700N NC Violet",
//         span: "349,99 ₼",
//         h3: "319,99 ₼",
//         button: "sebete at"

//     },
//     {
//         sekil: "https://kontakt.az/media/catalog/product/cache/af5adeb2067c0aba1e00926f461cb34e/n/e/new-project-2023-02-17t101813.676-1_png_1.png",
//         h1: "Notbuk Apple MacBook Pro 16 MNWE3RU/A Silver",
//         span: "9,449,99 ₼",


//         h3: "8.449,99  ₼",
//         button: "sebete at"

//     }, {
//         sekil: "https://kontakt.az/media/catalog/product/cache/af5adeb2067c0aba1e00926f461cb34e/t/m/tm-dg-kot-1114-nb-2380.png",
//         h1: "Notbuk Apple MacBook Pro 16 MRW63RU/A Silver",
//         span: "7,449,99 ₼",
//         h3: "6.999,99 ₼",
//         button: "sebete at"

//     }, {
//         sekil: "https://kontakt.az/media/catalog/product/cache/af5adeb2067c0aba1e00926f461cb34e/2/_/2_51.jpg_w",
//         h1: "Apple 60W Magsafe 2 Adapter Macbook Pro 15 Md565",
//         span: "299,99₼",
//         h3: "229,99 ₼",
//         button: "sebete at",
//         icon: "fa-cart-shopping"

//     }


fetch('https://dummyjson.com/products')
.then(res => res.json())
.then(json => {

json.products.forEach(p => {
    document.querySelector(".shop .products").innerHTML+=

    `
    <div class="product" onclick="getProduct(${p.id})">
    <img src="${p.thumbnail}" alt="">
        <h1> "${p.description}"</h1>
          
         <h3>${p.price}₼</h3>
         
         </div>
        
    `
    
});
})

fetch('https://dummyjson.com/products/categories')
.then(res => res.json())
.then(json => {

json.forEach(c=> {
  document.querySelector(".menu-kataloq ul").innerHTML+=

`<li>
<img class="catalogMenu__icon1" src=""></img>
<span>${c}</span></li>`
    
});
})



document.querySelector(".btn1").addEventListener("click", function () {
   
    document.querySelector(".menu-modal").style.display="block"
    document.querySelector(".modal-x button").addEventListener("click", function () {
   
        document.querySelector(".menu-modal").style.display="none"
    
    
    
    })


})
document.querySelector(".kataloq ").addEventListener("click", function () {

    document.querySelector(".menu-kataloq").style.display="block"
  
    
        
    })
    
   const getProduct=(id)=>{
    console.log(id);
    fetch('https://dummyjson.com/products/'+id)
.then(res => res.json())
.then(json => {

});


}
   
  
