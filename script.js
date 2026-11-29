// Ambil elemen dari HTML
const menuButton = document.querySelector(".menu-button");
const closeButton = document.querySelector(".close-sidebar");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".sidebar-overlay");

// Fungsi membuka sidebar
function openSidebar() {
    sidebar.classList.add("active");
    overlay.classList.add("active");
}

// Fungsi menutup sidebar
function closeSidebar() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
}

// Klik hamburger untuk membuka
menuButton.addEventListener("click", openSidebar);

// Klik X untuk menutup
closeButton.addEventListener("click", closeSidebar);

// Klik area gelap untuk menutup
overlay.addEventListener("click", closeSidebar);
// GENRE DROPDOWN
// GENRE DROPDOWN

const genreButton = document.querySelector(".genre-toggle");
const genreDropdown = document.querySelector(".genre-dropdown");

if (genreButton && genreDropdown) {
    genreButton.addEventListener("click", function(event) {
        event.preventDefault();
        genreDropdown.classList.toggle("active");
    });
}

const genreGroups = document.querySelectorAll(".genre-group");

genreGroups.forEach(function(group) {
    const button = group.querySelector(".genre-item");

    if (button) {
        button.addEventListener("click", function() {
            genreGroups.forEach(function(otherGroup) {
                if (otherGroup !== group) {
                    otherGroup.classList.remove("active");
                }
            });

            group.classList.toggle("active");
        });
    }
});
// FEATURED BUTTON INTERACTION

const featuredButtons = document.querySelectorAll(
    ".read-button, .save-button"
);

featuredButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.classList.toggle("selected");

        if (button.classList.contains("save-button")) {
            if (button.classList.contains("selected")) {
                button.textContent = "♥ Saved";
            } else {
                button.textContent = "♡ Save";
            }
        }
    });
});
