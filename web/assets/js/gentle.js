document.cookie = 'cookieName=value; SameSite=None; Secure'

let navbar = document.querySelector('.navbar')
let navLinks = document.querySelector('.nav-links-wrapper')
let menuOpenBtn = document.querySelector('.hamburger')
let bodyWrapper = document.querySelector('.body-wrapper')

////
////
////---------NAVIGATION DROPDOWN Mobile----------////
// function toggleMenu() {
//   if (navLinks.style.top === '70px') {
//     navLinks.style.top = '-100vh' // Close the menu
//     $('.hamburger').removeClass('rotate-icon')
//     bodyWrapper.classList.remove('active-nav') // Remove active-nav class
//   } else {
//     navLinks.style.top = '70px' // Open the menu
//     $('.hamburger').addClass('rotate-icon')
//     bodyWrapper.classList.add('active-nav') // Add active-nav class
//   }
// }
// // Use menuOpenBtn to toggle the menu state
// menuOpenBtn.onclick = toggleMenu

function openMenu() {
  navLinks.style.top = '70px'
  $('.hamburger').addClass('rotate-icon')
  bodyWrapper.classList.add('active-nav')
  $('html').css('overscroll-behavior', 'none')
  $('body').css('overflow-y', 'hidden')
}

// Function to close the menu and remove CSS classes
function closeMenu() {
  navLinks.style.top = '-100vh'
  $('.hamburger').removeClass('rotate-icon')
  bodyWrapper.classList.remove('active-nav')
  $('html').css('overscroll-behavior', 'auto')
  $('body').css('overflow-y', 'unset')
}

// Function to toggle menu state
function toggleMenu() {
  if (navLinks.style.top === '70px') {
    closeMenu() // Close the menu
  } else {
    openMenu() // Open the menu
  }
}

// Use menuOpenBtn to toggle the menu state
menuOpenBtn.onclick = toggleMenu

////
////
////---------for body when nav hovers----------////

// Check if it's a touchscreen device
// function isTouchDevice() {
//   return 'ontouchstart' in window || navigator.maxTouchPoints
// }

// // Conditionally bind/unbind hover event based on device type
// if (!isTouchDevice()) {
//   let delayTimer
//   $('li.nav-hover').hover(
//     function () {
//       // Clear any existing delay timer
//       clearTimeout(delayTimer)
//       // Set a new delay for adding the class
//       delayTimer = setTimeout(() => {
//         $('.body-wrapper').addClass('active-nav')
//         $('html').css('overscroll-behavior', 'none')
//         $('body').css('overflow-y', 'hidden')
//       }) // Adjust the delay time (in milliseconds) as needed
//     },
//     function () {
//       // Clear any existing delay timer
//       clearTimeout(delayTimer)
//       // Set a new delay for removing the class
//       delayTimer = setTimeout(() => {
//         $('.body-wrapper').removeClass('active-nav')
//         $('html').css('overscroll-behavior', 'auto')
//         $('body').css('overflow-y', 'unset')
//       }) // Adjust the delay time (in milliseconds) as needed
//     }
//   )
// }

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

document.addEventListener('click', function (event) {
  if (!navLinks.contains(event.target) && !menuOpenBtn.contains(event.target)) {
    navLinks.style.top = '-100vh' // Close the menu
    $('.hamburger').removeClass('rotate-icon')
    bodyWrapper.classList.remove('active-nav')
  }
})

////
////
////---------fix mobile dropdown position----------////
// $(function () {
//   // fix mobile dropdown position
//   var hash = window.location.hash
//   if (hash) {
//     var navHeight = $('nav').innerHeight()
//     $('html, body').animate(
//       {
//         scrollTop: $(hash).offset().top - navHeight,
//       },
//       300
//     )
//   }
// })
$(function () {
  var hash = window.location.hash
  if (hash) {
    var targetElement = $(hash)
    if (targetElement.length) {
      // Check if the element exists
      var navHeight = $('nav').innerHeight()
      $('html, body').animate(
        {
          scrollTop: targetElement.offset().top - navHeight,
        },
        300
      )
    } else {
      console.error('Hash target element not found:', hash)
    }
  }
})
