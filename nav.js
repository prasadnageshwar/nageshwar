document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.querySelector(".menu-toggle");
    const navList = document.querySelector(".navlist");
    if (toggleBtn && navList) {
        toggleBtn.addEventListener("click", function () {
            navList.classList.toggle("active");
        });
    }
});
