$(document).ready(function () {
  var $tabs = $('#horizontalTab')
  $tabs.responsiveTabs({
    rotate: false,
    startCollapsed: 'false',
    collapsible: 'accordion',
    setHash: true,
    click: function (e, tab) {
      $('.info').html('Tab <strong>' + tab.id + '</strong> clicked!')
    },
    activate: function (e, tab) {
      $('.info').html('Tab <strong>' + tab.id + '</strong> activated!')
    },
  })
})
