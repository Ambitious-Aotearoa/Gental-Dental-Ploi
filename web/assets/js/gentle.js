let navbar = document.querySelector('.navbar')
let navLinks = document.querySelector('.nav-links-wrapper')
let menuOpenBtn = document.querySelector('.hamburger')

// First we get the viewport height and we multiple it by 1% to get a value for a vh unit
let vh = window.innerHeight * 0.01
// Then we set the value in the --vh custom property to the root of the document
document.documentElement.style.setProperty('--vh', `${vh}px`)

// We listen to the resize event
window.addEventListener('resize', () => {
  // We execute the same script as before
  let vh = window.innerHeight * 0.01
  document.documentElement.style.setProperty('--vh', `${vh}px`)
})

////
////
////---------NAVIGATION DROPDOWN Mobile----------////
function toggleMenu() {
  if (navLinks.style.top === '70px') {
    navLinks.style.top = '-100vh' // Close the menu
    $('.hamburger').removeClass('rotate-icon')
  } else {
    navLinks.style.top = '70px' // Open the menu
    $('.hamburger').addClass('rotate-icon')
  }
}

// Use menuOpenBtn to toggle the menu state
menuOpenBtn.onclick = toggleMenu

////
////
////---------for body when nav hovers----------////
let delayTimer
$('li.nav-hover').hover(
  function () {
    // Clear any existing delay timer
    clearTimeout(delayTimer)
    // Set a new delay for adding the class
    delayTimer = setTimeout(() => {
      $('.body-wrapper').addClass('active-nav')
    }) // Adjust the delay time (in milliseconds) as needed
  },
  function () {
    // Clear any existing delay timer
    clearTimeout(delayTimer)
    // Set a new delay for removing the class
    delayTimer = setTimeout(() => {
      $('.body-wrapper').removeClass('active-nav')
    }) // Adjust the delay time (in milliseconds) as needed
  }
)

////
////
////---------FOR DROPDOWNS/SUBMENUS ON MOBILE----------////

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

// Function to remove active class on Escape key press
$(document).keydown(function (event) {
  if (event.key === 'Escape') {
    $('.link.active').removeClass('active')
  }
})

// Function to remove active class when hamburger icon is clicked
$('.hamburger').click(function () {
  $('.link').removeClass('active')
})

////
////
////---------fix mobile dropdown position----------////
$(function () {
  // fix mobile dropdown position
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

// $(document).ready(function () {
//   // Initialize hoverIntent for your navigation menu
//   $('li.nav-hover').hoverIntent({
//     over: function () {
//       $(this).addClass('activate') // Add a class to the hovered item
//       $('.body-wrapper').addClass('active-nav')
//     },
//     out: function () {
//       $(this).removeClass('activate') // Remove the class when mouse leaves
//       $('.body-wrapper').removeClass('active-nav')
//     },
//     timeout: 500, // Delay in milliseconds
//   })
// })
