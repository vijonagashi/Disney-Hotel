const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});


const user = {
    first_name: "Emma",
    last_name: "Wilson",
    email: "emma@example.com",
    country: "United Kingdom"
};


document.getElementById("profile-name").textContent =
    user.first_name + " " + user.last_name;

document.getElementById("first-name").textContent = user.first_name;

document.getElementById("last-name").textContent = user.last_name;

document.getElementById("email").textContent = user.email;

document.getElementById("country").textContent = user.country;


document.getElementById("logout-btn").addEventListener("click", function () {
    window.location.href = "login.html";
});
