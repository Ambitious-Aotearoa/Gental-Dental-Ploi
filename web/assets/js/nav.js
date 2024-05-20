let navbar = document.querySelector('.navbar')
let navLinks = document.querySelector('.nav-links-wrapper')
let menuOpenBtn = document.querySelector('.hamburger')
let bodyWrapper = document.querySelector('.body-wrapper')

////////////////////////////
////////////////////////////
////////////////////////////
////////////////////////////
////////////////////////////MOBILE NAV
////Open nav, toggle hamburger and add non scroll to body
function toggleMenu() {
  if (navLinks.style.top === '70px') {
    navLinks.style.top = '-100vh' // Close the menu
    $('.hamburger').removeClass('rotate-icon')
    $('body').removeClass('nav-active')
  } else {
    navLinks.style.top = '70px' // Open the menu
    $('.hamburger').addClass('rotate-icon')
    $('body').addClass('nav-active')
  }
}
// Use menuOpenBtn to toggle the menu state
menuOpenBtn.addEventListener('click', toggleMenu)

////////////////////////////
////////////////////////////
//// Close the menu, remove scroll state and rotate hamburger if the user touches outside of it
function closeMenu(event) {
  if (!navLinks.contains(event.target) && !menuOpenBtn.contains(event.target)) {
    navLinks.style.top = '-100vh' // Close the menu
    $('.hamburger').removeClass('rotate-icon')
    $('body').removeClass('nav-active')
  }
}
document.addEventListener('touchstart', closeMenu)
document.addEventListener('click', closeMenu)

////////////////////////////
////////////////////////////
//// OPen nav, onclicking a heading, sub menu dropdowns
$('.link').click(function (e) {
  //e.preventDefault() // Prevent default link behavior
  // Check if the clicked link already has the active class
  if ($(this).hasClass('active')) {
    // If yes, remove the active class
    $(this).removeClass('active')
  } else {
    // If not, remove active class from all links and add it to the clicked link
    $('.link').removeClass('active')
    $(this).addClass('active')
  }
})

// Cose the open dropdown if the hamburger menu is closed
$('.hamburger').click(function () {
  $('.link').removeClass('active')
})

////////////////////////////
////////////////////////////
////////////////////////////
////////////////////////////
////////////////////////////DESKTOP MENU

//Check if it's a touchscreen device
function isTouchDevice() {
  return 'ontouchstart' in window || navigator.maxTouchPoints
}

if (!isTouchDevice()) {
  $('li.nav-hover').on('mouseenter', function () {
    $('body').addClass('nav-active')
  })

  $('li.nav-hover').on('mouseleave', function () {
    $('body').removeClass('nav-active')
  })
}

////////////////////////////
////////////////////////////
////////////////////////////
////////////////////////////
////////////////////////////
//This code opens the correct contact page tab, for each location, with enough space for the nav
$(function () {
  var hash = window.location.hash
  if (hash) {
    var navHeight = $('nav').innerHeight()
    $('html, body').animate(
      {
        scrollTop: $(hash).offset().top - navHeight,
      },
      300
    )
  }
})
