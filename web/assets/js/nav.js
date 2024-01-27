function navigation() {
  // Toggle hamburger menu
  $('nav .hamburger').click(function (event) {
    event.stopPropagation()
    var topLevel = $('.topLevel')
    topLevel.toggle()

    if (!topLevel.is(':visible')) {
      // If hamburger menu is closed, hide all ul elements inside topLevel
      $('.topLevel div ul').hide()
    }
  })

  // Toggle ul when clicking on div inside topLevel
  $('.topLevel div').click(function (e) {
    e.stopPropagation()
    $(this).find('ul').toggle()
  })

  // Close hamburger menu and ul toggles when clicking outside on mobile devices
  // $(document).click(function (event) {
  //   if (window.innerWidth <= 768) {
  //     var target = $(event.target)

  //     // Check if the clicked element is not within the navigation menu or the hamburger button
  //     if (!target.closest('nav').length && !target.hasClass('hamburger')) {
  //       $('.topLevel').hide()
  //       $('.topLevel div ul').hide() // Close ul elements inside topLevel
  //     }
  //   }
  // })
}

function checkMediaQuery() {
  // Specify your media query here
  const mediaQuery = window.matchMedia('(min-width: 768px)')

  // Check if the media query matches
  if (!mediaQuery.matches) {
    $('.topLevel').css('display', 'none')
  } else {
    $('.topLevel').css('display', 'flex')
  }
}

$(document).ready(function () {
  navigation()
  checkMediaQuery()
})

// Check on browser resize
$(window).resize(function () {
  checkMediaQuery()
})
