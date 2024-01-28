function navigation() {
  // Variable to track if navigation hamburger has been toggled
  var hamburgerToggled = false

  //MOBILE  Toggle hamburger menu
  $('nav .hamburger').click(function (event) {
    event.stopPropagation()
    var topLevel = $('.topLevel')
    topLevel.toggle()
    hamburgerToggled = !hamburgerToggled

    if (!topLevel.is(':visible')) {
      // If hamburger menu is closed, hide all ul elements inside topLevel (if/if not they've been opened)
      $('.topLevel div ul').hide()
    }

    // Check if nav is open - if open stop body scroll and overscroll pull up behaviour, if closed remove this
    if (topLevel.is(':visible')) {
      $('html, body').css('overscroll-behavior', 'none')
      $('body').css('overflow-y', 'hidden')
    } else {
      $('html, body').css('overscroll-behavior', 'auto')
      $('body').css('overflow-y', 'unset')
    }
  })

  // DESKTOP Show dropdowns when clicking on menu items
  $('.topLevel div').click(function (e) {
    e.stopPropagation()
    $(this).find('ul').toggle()
  })

  // MOBILE Close hamburger menu (and ul toggles) when clicking outside of navigation
  $(document).click(function (event) {
    if (window.innerWidth <= 768) {
      var target = $(event.target)

      // Check if the clicked element is not within the navigation menu or the hamburger button.
      if (!target.closest('nav').length && !target.hasClass('hamburger')) {
        $('.topLevel').hide()
        $('.topLevel div ul').hide()
        $('html, body').css('overscroll-behavior', 'auto')
        $('body').css('overflow-y', 'unset')
      }
    }
  })

  // Reload the page when hamburger is toggled and browser is resized
  $(window).resize(function () {
    checkMediaQuery() // Check media query first
    if (window.innerWidth <= 768 && hamburgerToggled) {
      location.reload()
      // Reload the page if hamburger toggled and window resized to mobile view
    }
  })
}

// Stop menu from disappearing, and hover not working when adjusting browser from mobile to desktop
function checkMediaQuery() {
  const mediaQuery = window.matchMedia('(min-width: 768px)')
  // Check if the media query matches
  if (!mediaQuery.matches) {
    $('.topLevel').css('display', 'none')
  } else {
    $('.topLevel').css('display', 'flex')
  }
}

// Load when ready
$(document).ready(function () {
  navigation()
  checkMediaQuery()
})
