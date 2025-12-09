var suallar = [
    {
        sual: "what is 14+2",
        a: "A)23",
        b: "B)16",
        c: "C)19",
        d: "D)13",
        duz: "B)16"
    },
    {
        sual: "what is 14+1",
        a: "A)29",
        b: "B)36",
        c: "C)18",
        d: "D)15",
        duz: "D)15"
    },
    {
        sual: "what is 17+2",
        a: "A)19",
        b: "B)46",
        c: "C)15",
        d: "D)20",
        duz: "A)19"
    }, {
        sual: "what is 20+5",
        a: "A)20",
        b: "B)43",
        c: "C)25",
        d: "D)10",
        duz: "C)25"
    },
    {
        sual: "what is 27+25",
        a: "A)59",
        b: "B)72",
        c: "C)51",
        d: "D)52",
        duz: "D)52"
    }
]
var cavablar=[


]

$(".answer ul").on("click","li",function () {
 


})
$(".btn1").click(function () {
    $(".join").hide()
    $(".name p").html($(".ad").val())
    $(".last-name p").html($(".soyad").val())
})

var a = 0
function sualdoldur() {
    $(".question").html(`<h1>${suallar[a].sual}</h1>`)
    $(".answers ul").html(`
    <li>${suallar[a].a}</li>
    <li>${suallar[a].b}</li>
    <li>${suallar[a].c}</li>
    <li>${suallar[a].d}</li>
    `)
}

$(".btn2").click(function () {
    sualdoldur()
})

$(".ireli").click(function () {
    $(".answers").css("pointer-events", "auto")
    a++
    sualdoldur()
    $(".nomreler .say").each(function () {
        $(this).css("background-color","")
       if (($(this).text()-1)==a) {
        $(this).css("background-color","green")
       }
    })
    if (suallar.length-1==a) {
        a=-1
        
    }
})

$(".geri").click(function () {
    a--
    if (a<0) {
      a=suallar.length-1  
    }
    $(".nomreler .say").each(function () {
        $(this).css("background-color","")
       if (($(this).text()-1)==a) {
        $(this).css("background-color","green")
       }
    })
    sualdoldur()
   
    
})

var deq = 10
var saniye = 60
$(".btn2").click(function () {
    setInterval(() => {
        saniye--
        $(".saniye").text(("0" + saniye).slice(-2))

        if (saniye == 0) {
            deq--
            saniye = 60
            $(".deqiqe").text(("0" + deq).slice(-2))
        }
    }, 100);
})

var sehv=0;
var duzgun=0
$(".answers").on("click", "li", function () {
    // console.log($(this).text());
    // console.log(suallar[a].duz);
    $(".answers").css("pointer-events", "none")
    if ($(this).text() == suallar[a].duz) {
        duzgun++
        $(this).css("background-color", "green")
    }
    else {
        $(this).css("background-color", "red")
        sehv++
       

    }
})

$(".say").click(function () {
    $(".say").css("background-color","")
     $(this).css("background-color", "green")
    a = $(this).text() - 1
    sualdoldur()

})
$(".btn3").click(function () {
    $(".exam").hide()
    $(".result").show()
    $(".duzgun").append(duzgun)
    $(".sehv").append(sehv)
    $(".bos").append(suallar.length-(duzgun+sehv))
    
})