window.addEventListener("scroll", () => {
    const header = document.querySelector("header"); // ✅ gets the first header
    console.log(header, window.scrollY);

    if (window.scrollY > 50) {
        header.classList.add("is-sticky");
    } else {
        header.classList.remove("is-sticky");
    }
});

$(document).ready(function () {
    $('.slider').slick({
        dots: true,             // Show navigation dots
        infinite: true,         // Infinite looping
        speed: 500,             // Transition speed
        slidesToShow: 3,        // Number of slides to show
        slidesToScroll: 3,      // Number of slides to scroll
        autoplay: true,         // Enable autoplay
        autoplaySpeed: 2000,    // Autoplay speed (ms)
        arrows: false,            // Show next/prev arrows
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 1008,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                },
            },
            {
                breakpoint: 780,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
        customPaging: function (slider, i) {
            return '<button type="button"></button>'; // Empty button, sirf dot dikhayega
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
  const dropdownLinks = document.querySelectorAll(".nav-item.dropdown .nav-link");

  dropdownLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      if (window.innerWidth < 992) { // Bootstrap lg breakpoint
        e.preventDefault(); // stop redirect
        const dropdownMenu = this.nextElementSibling;
        
        // Close other open dropdowns
        document.querySelectorAll(".dropdown-menu.show").forEach(menu => {
          if (menu !== dropdownMenu) {
            menu.classList.remove("show");
          }
        });

        // Toggle current one
        dropdownMenu.classList.toggle("show");
      }
    });
  });
});


// Toggle menu open/close
const menuOpen = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const navbarNav = document.getElementById("navbarNav");

// Open menu
menuOpen.addEventListener("click", function () {
    navbarNav.classList.toggle("show");
});

// Close menu
menuClose.addEventListener("click", function () {
    navbarNav.classList.remove("show");
});


function setEqualHeight() {
  var maxHeight = 0;
  $(".reviews-list").css("height", "auto"); // reset before calculation
  $(".reviews-list").each(function () {
    if ($(this).outerHeight() > maxHeight) {
      maxHeight = $(this).outerHeight();
    }
  });
  $(".reviews-list").css("height", maxHeight + "px");
}

// Call after slick init
$('.slider').on('setPosition', function () {
  setEqualHeight();
});