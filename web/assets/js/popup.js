$(function () {
  // Open Popup
  $('[popup-open]').on('click', function () {
    var popup_name = $(this).attr('popup-open')
    $('[popup-name="' + popup_name + '"]').fadeIn(300)
  })

  // Close Popup
  $('[popup-close]').on('click', function (e) {
    e.stopPropagation() // Prevent click event from propagating to parent elements
    var popup_name = $(this).attr('popup-close')
    $('[popup-name="' + popup_name + '"]').fadeOut(300)
  })
})
