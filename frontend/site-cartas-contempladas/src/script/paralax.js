window.addEventListener("scroll", function () {
  var parallaxContent = document.querySelector(".parallax-content");
  var scrolled = window.pageYOffset;
  parallaxContent.style.transform =
    "translate3d(0, " + scrolled * 0.4 + "px, 0)";
});
