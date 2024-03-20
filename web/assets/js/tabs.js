$(function () {
  // Check if there's a hash in the URL
  var hash = window.location.hash
  var initialTab

  // If hash exists and it starts with '#tabs-', set initialTab accordingly
  if (hash && hash.indexOf('#tabs-') === 0) {
    initialTab = $('#tabs ' + hash).index()
  } else {
    initialTab = $(window).width() < 1024 ? 3 : 0
  }

  $('#tabs')
    .tabs({
      active: initialTab,
    })
    .accordionWhenNot('(min-width: 1024px)')

  // Attach click event listener to tab elements
  $('#tabs [role="tab"]').on('click', function () {
    if ($(window).width() < 1024) {
      // Scroll to the top of the #test element
      $('html, body').animate(
        {
          scrollTop: $('#test').offset().top,
        },
        300
      )
    }
  })

  // Offset scroll position if hash exists in URL
  if (hash) {
    var offsetheight = $('header').height()

    var offset = offsetheight + 60

    $('html, body').animate(
      {
        scrollTop: $(hash).offset().top - offset,
      },
      300
    )
  }
})

// $(function () {
//   var initialTab = $(window).width() < 1024 ? 3 : 0
//   $('#tabs')
//     .tabs({
//       active: initialTab,
//       // hide: { effect: 'slideUp', duration: 100 },
//       // show: { effect: 'slideDown', duration: 300 },
//     })
//     .accordionWhenNot('(min-width: 1024px)')

//   // Attach click event listener to tab elements
//   $('#tabs [role="tab"]').on('click', function () {
//     if ($(window).width() < 1024) {
//       // Scroll to the top of the #test element
//       $('html, body').animate(
//         {
//           scrollTop: $('#test').offset().top,
//         },
//         300
//       )
//     }
//   })
// })

$.fn.accordionWhenNot = function (mediaQuery) {
  var tabs = this
  var mq = matchMedia(mediaQuery)
  mq.addListener(mm)
  mm(mq)
  return tabs
  function mm(mql) {
    if (!mql.matches) {
      tabs.each(function (i, tab) {
        $(tab)
          .find('[role="tab"]')
          .each(function () {
            $(this).insertBefore('#' + $(this).attr('aria-controls'))
          })
      })
    } else {
      tabs.each(function (i, tab) {
        $(tab)
          .find('[role="tab"]')
          .each(function () {
            $(this).appendTo($('[role="tablist"]', tab))
          })
      })
    }
  }
}
