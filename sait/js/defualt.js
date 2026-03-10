$(document).ready(function(){


    // index header 검색 부분 
    $(".search").on("click",function(){
        $(this).toggleClass("on");
        $(this).css("background-color","#13289f");
        $(this).parent().next(".search2").slideToggle();
    })

    // Join us 페이지 
    // $(".join").on("click", function(){
    //     $(this).toggleClass("on")
    //     $(this).find(".join1_1").css("background-color","#1428a0").css("background-image","url(../img/sub/bu_nowArrowUp.png)");
    // });
    $(".join").on("click", function(){
        $(this).find(".join2").slideToggle();
        $(this).toggleClass("on")
    })
    $(".process").on("click",function(){
        $(this).find(".process2").slideToggle();
        $(this).toggleClass("on")
        // $(this).addClass("on")
    })
});