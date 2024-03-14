$(function () {
  // Open Popup
  $('[popup-open]').on('click', function () {
    var popup_name = $(this).attr('popup-open')
    $('[popup-name="' + popup_name + '"]').fadeIn(300)
  })

  // Close Popup
  $('[popup-close]').on('click', function () {
    var popup_name = $(this).attr('popup-close')
    $('[popup-name="' + popup_name + '"]').fadeOut(300)
  })

  // Close Popup When Click Outside
  $(document).on('click', '.popup', function (e) {
    if ($(e.target).closest('.popup-content').length === 0) {
      // Check if the click is outside '.popup-content'
      $(this).fadeOut(300)
    }
  })
})
