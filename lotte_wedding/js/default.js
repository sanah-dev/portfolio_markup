$(document).ready(function(){
    $("footer .right a").on("click",function(){
        $(this).parent().toggleClass("on");
        $(".footer_menu").slideToggle(200);
    });
    $(".top_btn a").on("click",function(){
        $("html, body").animate({
            scrollTop:0

        }, 'swing');
    });
    //대메뉴 다음탭 나오는 액션 
    $(".gnb>ul>li").on("mouseenter",function(){
        $(this).stop().addClass("on");
        $(this).siblings().removeClass("on");
        
    $(".gnb>ul>li").on("mouseleave",function(){
        $(this).removeClass("on");
    });

    });
    //검색 부분 
    $(".header .right li.search").on("click",function(){
        $(".search_slide").slideToggle();
    });
    $(".search_slide .close").on("click",function(){
        $(".search_slide").slideUp();
        
    });
    
    //1024px부터 800px 이하 일때 전체메뉴 
    $(".all_menu").on("click",function(){
        $("body").css("overflow", "hidden");
        $(this).addClass("on");
        $(".all_menu_dim").fadeIn();
    });
    $(".all_menu_con>ul>li>a").on("click", function(){
        $(this).next("ul").slideToggle();   
        $(this).parent().siblings("li").children("ul").slideUp();
    });
    $(".all_menu_close").on("click", function(){
        $("body").css("overflow","visible");
        $(".all_menu_dim").fadeOut();
        $(".all_menu").removeClass("on");
        $("body").css("overflow","visible")
    });
    //하단 퀵메뉴 1024px 800px
    $(".quick_menu").on("click", function(){
        $(".all_menu_dim").fadeToggle();
        $(this).toggleClass("on");
    });
    $(window).on('scroll', function(){
       var scroll = $(this).scrollTop();
        console.log(scroll);
        if(scroll > 900){
            $('.main_bg_bottom .bike2>div').addClass('on');
            $('.main_bg_bottom').addClass('on');
        } else if(scroll > 600) { 
            $('.main_bg_bottom .bike2>div').addClass('go');
            $('.main_bg_bottom').addClass('go');
        }
    });
    // FAQ 유의사항 부분 
    var 유의사항 = $('.tab_con>ul>li');
    유의사항.on('click', function(){
        var idx = $(this).index();
        $(this).find('div.top_con_info').slideToggle();
        $(this).toggleClass('on');
        $(this).siblings().find('div.top_con_info').slideUp();
        $(this).siblings().removeClass('on');
    });
});