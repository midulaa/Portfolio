const menuIcon = document.getElementById("menuIcon");
const menuPopup = document.getElementById("menuPopup");

menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle("active");
    menuPopup.classList.toggle("show");
});

document.querySelectorAll(".menu-popup a").forEach(link => {
    link.addEventListener("click", () => {
        menuPopup.classList.remove("show");
        menuIcon.classList.remove("active");
    });
});
