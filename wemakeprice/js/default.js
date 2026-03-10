$(document).ready(function() {
  $(".menu_cate").on("click", function() {
    $(".category").fadeIn();
    $("body").addClass("hidden");
  });
  $(".category .back").on("click", function() {
    $(".category").fadeOut();
    $("body").removeClass("hidden");
  });
  $("#lnb li a").on("click", function() {
    var idx = $(this)
      .parent()
      .index();
    console.log(idx);
    $(this)
      .parent()
      .siblings()
      .removeClass("on");
    $(this)
      .parent()
      .addClass("on");
  });
  $(".tabs .tab a").on("click", function() {
    var idx = $(this)
      .parent()
      .index();
    console.log(idx);
    $(this)
      .parent()
      .siblings()
      .removeClass("on");
    $(this)
      .parent()
      .addClass("on");

    $(this)
      .parent()
      .parent()
      .siblings("section")
      .fadeOut();
    $(this)
      .parent()
      .parent()
      .siblings("section")
      .eq(idx)
      .fadeIn();
  });
  $(".quick .top").on("click", function() {
    $("html, body").animate({
      scrollTop: 0
    });
  });
});
