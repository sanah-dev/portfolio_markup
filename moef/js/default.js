$("document").ready(function () {
	$(".lnb_menu").on("click", function(){
		$("#lnb").fadeIn();
		$("body").addClass("hidden");
	});
	$("#lnb .close").on("click", function(){
		$("body").removeClass("hidden");
		$("#lnb").fadeOut();
	});
	$(".lnb_search").on("click", function(){
		$("#lnb_search").stop().slideToggle();
		$(this).toggleClass("hover");
	});
	$(".lnb_favor").on("click", function() {
		$("body").addClass("hidden");
		$("#favor").fadeIn();
	});
	$("#favor .close").on("click", function(){
		$("body").removeClass("hidden");
		$("#favor").fadeOut();
	});
	$("#favor .close").on("click", function(){
		$("body").removeClass("hidden");
		$("#favor").fadeOut();
	});
	$(".bbs_search .month").on("click", function(){
		$(this).next("div").stop().fadeToggle();
	});
	$(".menu_btm b > a").on("click", function(){
		$(this).parent().next().fadeIn();
		$("body").addClass("hidden");
	});
	$(".menu_btm > div > a").on("click", function(){
		$(this).parent().fadeOut();
		$("body").removeClass("hidden");
	});
});