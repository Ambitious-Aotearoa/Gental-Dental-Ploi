$(document).ready(function () {
  var $tabs = $('#horizontalTab')
  $tabs.responsiveTabs({
    rotate: false,
    startCollapsed: 'false',
    collapsible: 'accordion',
    setHash: true,
  })
})

$(document).ready(function () {
  $('#horizontalTab a').on('click', function (event) {
    event.preventDefault() // Prevent default anchor behavior

    var target = $(this).attr('href') // Get the target tab content ID
    var offsetTop = $(target).offset().top // Calculate the top offset position of the target tab content

    var topNav = $('.topNav').outerHeight()
    var navBar = $('.navbar').outerHeight()
    var tabss = $('.r-tabs-accordion-title.r-tabs-state-active').outerHeight()
    var navHeight = topNav + navBar + tabss

    // console.log(topNav, ',', navBar, ',', tabss)

    $('html, body').animate(
      {
        scrollTop: offsetTop - navHeight,
      },
      600
    ) // Animate scroll to the top of the target tab content
  })
})
