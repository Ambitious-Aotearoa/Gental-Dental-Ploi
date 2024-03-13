$(function () {
  $('.member').each(function () {
    $(this).dialog({
      autoOpen: false,
      draggable: false,
      modal: true,
      width: '100vw',
      position: { my: 'top right', at: 'right bottom', of: 'body' },
      show: {
        duration: 1000,
      },
      hide: {
        duration: 1000,
      },
      open: function (event, ui) {
        // Prevent body scroll when dialog is open
        $('body').css('overflow', 'hidden')
        $('html').css('overflow', 'hidden')
        $('member-profile').css('display', 'block')
      },
      close: function (event, ui) {
        // Allow body scroll when dialog is closed
        $('body').css('overflow', 'auto')
        $('html').css('overflow', 'auto')
        $('member-profile').css('display', 'none')
      },
    })
  })

  $('.opener').on('click', function () {
    var targetId = $(this).data('target')
    $('#' + targetId).dialog('open')
  })
})
