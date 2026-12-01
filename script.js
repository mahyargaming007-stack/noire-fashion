
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.opacity = "1";
        backToTop.style.pointerEvents = "auto";
    } else {
        backToTop.style.opacity = "0";
        backToTop.style.pointerEvents = "none";
    }
});
