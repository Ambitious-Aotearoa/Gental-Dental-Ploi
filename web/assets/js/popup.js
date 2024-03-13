$(function () {
  $('.member').each(function () {
    $(this).dialog({
      autoOpen: false,
      draggable: false,
      modal: true,
      width: '100vw',
      position: { my: '0 right', at: 'right top', of: window },
      show: {
        duration: 1000,
      },
      hide: {
        duration: 1000,
      },
    })
  })

  $('.opener').on('click', function () {
    var targetId = $(this).data('target')
    $('#' + targetId).dialog('open')
  })
})
