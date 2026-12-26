// =================================
// MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("mainNavigation");

menuToggle.addEventListener("click", function () {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// =================================
// RESOURCES DROPDOWN
// =================================

const resourcesToggle = document.getElementById("resourcesToggle");
const resourcesDropdown = resourcesToggle.closest(".dropdown");

resourcesToggle.addEventListener("click", function (event) {

    event.stopPropagation();

    const isOpen = resourcesDropdown.classList.toggle("open");

    resourcesToggle.setAttribute("aria-expanded", isOpen);

});


// =================================
// CLOSE MENU ON OUTSIDE CLICK
// =================================

document.addEventListener("click", function (event) {

    if (!navigation.contains(event.target) &&
        !menuToggle.contains(event.target)) {

        navigation.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

    }

    if (!resourcesDropdown.contains(event.target)) {

        resourcesDropdown.classList.remove("open");
        resourcesToggle.setAttribute("aria-expanded", "false");

    }

});


// =================================
// CLOSE MENU WITH ESCAPE KEY
// =================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navigation.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

        resourcesDropdown.classList.remove("open");
        resourcesToggle.setAttribute("aria-expanded", "false");

    }

});