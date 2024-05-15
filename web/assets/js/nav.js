// function navigation() {
//   // Toggle hamburger menu
//   $('.hamburger').click(function (event) {
//     event.stopPropagation()
//     var topLevel = $('.topLevel')
//     topLevel.toggle()

//     if (!topLevel.is(':visible')) {
//       // If hamburger menu is closed, hide all ul elements inside topLevel
//       $('.topLevel div ul').hide()
//     }

//     // Check if nav is open - add css
//     if (topLevel.is(':visible')) {
//       $('html, body').css('overscroll-behavior', 'none')
//       $('body').css('overflow-y', 'hidden')
//     } else {
//       $('html, body').css('overscroll-behavior', 'auto')
//       $('body').css('overflow-y', 'unset')
//     }
//   })

//   //show dropdowns when clicking on menu items
//   $('.topLevel div').click(function (e) {
//     e.stopPropagation()
//     $(this).find('.viewWrapper').toggle()
//     if (window.innerWidth <= 992) {
//       if ($(this).find('.viewWrapper').is(':visible')) {
//         $(this).find('i').css('transform', 'rotate(180deg)')
//       } else {
//         $(this).find('i').css('transform', 'rotate(0deg)')
//       }
//     }
//   })

//   $('.dropdown').hover(
//     function () {
//       $('html, body').css('overscroll-behavior', 'none')
//       $('body').css('overflow-y', 'hidden')
//       $('.body-wrapper').addClass('functionClass')
//     },
//     function () {
//       $('html, body').css('overscroll-behavior', 'auto')
//       $('body').css('overflow-y', 'unset')
//       $('.body-wrapper').removeClass('functionClass')
//     }
//   )

//   /////Close hamburger menu and ul toggles when clicking outside on mobile devices
//   $(document).click(function (event) {
//     if (window.innerWidth <= 992) {
//       var target = $(event.target)

//       // Check if the clicked element is not within the navigation menu or the hamburger button
//       if (!target.closest('nav').length && !target.hasClass('hamburger')) {
//         $('.topLevel').hide()
//         $('.topLevel div ul').hide()
//         $('html, body').css('overscroll-behavior', 'auto')
//         $('body').css('overflow-y', 'unset')
//       }
//     }
//   })
// }

// //stop menu from disappearing when adjusting browser from mobile to desktop
// function checkMediaQuery() {
//   const mediaQuery = window.matchMedia('(min-width: 992px)')
//   // Check if the media query matches
//   if (!mediaQuery.matches) {
//     $('.topLevel').css('display', 'none')
//   } else {
//     $('.topLevel').css('display', 'flex')
//   }
// }

// //load when ready
// $(document).ready(function () {
//   navigation()
//   checkMediaQuery()
// })

// // Check on browser resize
// $(window).resize(function () {
//   checkMediaQuery()
// })
