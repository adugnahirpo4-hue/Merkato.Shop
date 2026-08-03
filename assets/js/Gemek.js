// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Navigation links
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            alert(`You clicked ${this.textContent}`);
        });
    });

    // Search Form
    const searchForm = document.querySelector("form");
    const searchInput = searchForm.querySelector("input[type='text']");

    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let searchTerm = searchInput.value.trim();

        if (searchTerm === "") {
            alert("Please enter a product name.");
        } else {
            alert(`Searching for: ${searchTerm}`);
        }
    });

    // Review Form
    const reviewForm = document.querySelectorAll("form")[1];

    reviewForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const rating = document.getElementById("rating").value;
        const review = document.getElementById("review").value.trim();

        if (name === "" || review === "") {
            alert("Please fill in all review fields.");
            return;
        }

        alert(
            `Thank you, ${name}!\n\nRating: ${rating} stars\nYour review has been submitted successfully.`
        );

        reviewForm.reset();
    });

    // Product Images
    const images = document.querySelectorAll("img");

    images.forEach(img => {
        img.addEventListener("click", function () {
            alert("Product image selected!");
        });
    });

});