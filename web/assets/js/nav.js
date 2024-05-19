// document.cookie = 'cookieName=value; SameSite=None; Secure'

// let navbar = document.querySelector('.navbar')
// let navLinks = document.querySelector('.nav-links-wrapper')
// let menuOpenBtn = document.querySelector('.hamburger')
// let bodyWrapper = document.querySelector('.body-wrapper')

// ////
// ////
// //---------NAVIGATION DROPDOWN Mobile----------////
// function toggleMenu() {
//   if (navLinks.style.top === '70px') {
//     navLinks.style.top = '-100vh' // Close the menu
//     $('.hamburger').removeClass('rotate-icon')
//     $('body').removeClass('nav-active')
//   } else {
//     navLinks.style.top = '70px' // Open the menu
//     $('.hamburger').addClass('rotate-icon')
//     $('body').addClass('nav-active')
//   }
// }
// // Use menuOpenBtn to toggle the menu state
// menuOpenBtn.onclick = toggleMenu

// ////
// ////
// ////---------for body when nav hovers----------////

// //Check if it's a touchscreen device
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
//       delayTimer = setTimeout(() => {
//         $('body').addClass('nav-active')
//       }) // Adjust the delay time (in milliseconds) as needed
//     },
//     function () {
//       clearTimeout(delayTimer)
//       delayTimer = setTimeout(() => {
//         $('body').removeClass('nav-active')
//       }) // Adjust the delay time (in milliseconds) as needed
//     }
//   )
// }

// ////
// ////
// ////---------FOR DROPDOWNS/SUBMENUS ON MOBILE----------////
// ////ADD ACTIVE CLASS TO CSS
// $('.link').click(function (e) {
//   //e.preventDefault() // Prevent default link behavior

//   // Check if the clicked link already has the active class
//   if ($(this).hasClass('active')) {
//     // If yes, remove the active class
//     $(this).removeClass('active')
//   } else {
//     // If not, remove active class from all links and add it to the clicked link
//     $('.link').removeClass('active')
//     $(this).addClass('active')
//   }
// })

// // Function to remove active class on Escape key press
// $(document).keydown(function (event) {
//   if (event.key === 'Escape') {
//     $('.link.active').removeClass('active')
//   }
// })

// // Function to remove active class when hamburger icon is clicked
// $('.hamburger').click(function () {
//   $('.link').removeClass('active')
// })

// ///closing or clicking outside of nav
// document.addEventListener('click', function (event) {
//   if (!navLinks.contains(event.target) && !menuOpenBtn.contains(event.target)) {
//     navLinks.style.top = '-100vh' // Close the menu
//     $('.hamburger').removeClass('rotate-icon')
//     bodyWrapper.classList.remove('active-nav')
//   }
// })

// ////
// ////
// ////---------for the contact page, navigating to the correct tab in the nav dropdown----------////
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

document.cookie = 'cookieName=value; SameSite=None; Secure'

let navbar = document.querySelector('.navbar')
let navLinks = document.querySelector('.nav-links-wrapper')
let menuOpenBtn = document.querySelector('.hamburger')
let bodyWrapper = document.querySelector('.body-wrapper')

// Function to toggle the menu
function toggleMenu() {
  if (navLinks.style.top === '70px') {
    navLinks.style.top = '-100vh' // Close the menu
    menuOpenBtn.classList.remove('rotate-icon')
    document.body.classList.remove('nav-active')
  } else {
    navLinks.style.top = '70px' // Open the menu
    menuOpenBtn.classList.add('rotate-icon')
    document.body.classList.add('nav-active')
  }
}

// Use menuOpenBtn to toggle the menu state
menuOpenBtn.onclick = toggleMenu

// Function to handle clicks outside the navigation
function handleOutsideClick(event) {
  if (!navLinks.contains(event.target) && !menuOpenBtn.contains(event.target)) {
    navLinks.style.top = '-100vh' // Close the menu
    menuOpenBtn.classList.remove('rotate-icon')
    document.body.classList.remove('nav-active')
  }
}

// Add event listeners for both click and touch events
document.addEventListener('click', handleOutsideClick)
document.addEventListener('touchstart', handleOutsideClick)

////---------FOR DROPDOWNS/SUBMENUS ON MOBILE----------////
$('.link').click(function (e) {
  if ($(this).hasClass('active')) {
    $(this).removeClass('active')
  } else {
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

// Check if it's a touchscreen device
function isTouchDevice() {
  return 'ontouchstart' in window || navigator.maxTouchPoints
}

// Conditionally bind/unbind hover event based on device type
if (!isTouchDevice()) {
  let delayTimer
  $('li.nav-hover').hover(
    function () {
      // Clear any existing delay timer
      clearTimeout(delayTimer)
      delayTimer = setTimeout(() => {
        $('body').addClass('nav-active')
      }, 200) // Adjust the delay time (in milliseconds) as needed
    },
    function () {
      clearTimeout(delayTimer)
      delayTimer = setTimeout(() => {
        $('body').removeClass('nav-active')
      }, 200) // Adjust the delay time (in milliseconds) as needed
    }
  )
}

// Fix for the contact page navigation to the correct tab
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
