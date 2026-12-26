(function () {
  'use strict';
  var video = document.getElementById('trailer');
  document.getElementById('playTrailer').addEventListener('click', function (event) {
    event.preventDefault();
    video.scrollIntoView({ block: 'center' });
    video.focus({ preventScroll: true });
    video.play().catch(function (error) {
      if (error.name === 'NotSupportedError') window.location.href = video.src;
    });
  });
})();
