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
  $('#horizontalTab').on('click', 'a:not(.bttn a)', function (event) {
    event.preventDefault() // Prevent default anchor behavior

    var target = $(this).attr('href') // Get the target tab content ID
    var offsetTop = $(target).offset().top // Calculate the top offset position of the target tab content

    var topNav = $('.topNav').outerHeight()
    var navBar = $('.navbar').outerHeight()
    var tabss = $('.r-tabs-accordion-title.r-tabs-state-active').outerHeight()
    var navHeight = topNav + navBar + tabss

    $('html, body').animate(
      {
        scrollTop: offsetTop - navHeight,
      },
      600
    )
  })
})

// $(document).ready(function () {
//     $('#horizontalTab').on('click', 'a:not(.bttn a)', function (event) {
//       event.preventDefault() // Prevent default anchor behavior

//       var target = $(this).attr('href') // Get the target tab content ID
//       var $targetElement = $(target)

//       // Ensure the target exists before attempting to scroll
//       if ($targetElement.length) {
//         var offsetTop = $targetElement.offset().top // Calculate the top offset position of the target tab content

//         // Calculate the height of the fixed elements to offset
//         var topNavHeight = $('.topNav').outerHeight() || 0
//         var navBarHeight = $('.navbar').outerHeight() || 0
//         var activeTabHeight = $('.r-tabs-accordion-title.r-tabs-state-active').outerHeight() || 0
//         var totalOffset = topNavHeight + navBarHeight + activeTabHeight

//         $('html, body').animate(
//           {
//             scrollTop: offsetTop - totalOffset,
//           },
//           600
//         )
//       }
//     })
//   })
