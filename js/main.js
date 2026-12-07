// Reproductor de la página de gracias.
// Los navegadores solo permiten autoplay si el video va sin sonido,
// así que arranca silenciado y el visitante activa el sonido con un botón.
(function () {
  var player = document.getElementById('player');
  var video = document.getElementById('video');
  var center = document.getElementById('center');
  var centerText = document.getElementById('centerText');
  var sound = document.getElementById('sound');
  var soundText = document.getElementById('soundText');
  var progress = document.getElementById('progress');

  function setState(state) { player.dataset.state = state; }

  function play() {
    var attempt = video.play();
    if (attempt && attempt.catch) {
      attempt.catch(function () {
        centerText.textContent = 'Ver video';
        setState('blocked');
      });
    }
  }

  video.addEventListener('playing', function () { setState('playing'); });
  video.addEventListener('pause', function () {
    if (!video.ended) { centerText.textContent = 'Continuar'; setState('paused'); }
  });
  video.addEventListener('ended', function () {
    centerText.textContent = 'Ver otra vez';
    setState('ended');
  });
  video.addEventListener('timeupdate', function () {
    if (video.duration) progress.style.transform = 'scaleX(' + (video.currentTime / video.duration) + ')';
  });

  // Si el archivo no existe o no carga, no dejamos controles rotos.
  var source = video.querySelector('source');
  source.addEventListener('error', function () { setState('error'); player.querySelector('.player__center').hidden = true; });

  center.addEventListener('click', function () {
    if (video.ended) video.currentTime = 0;
    play();
  });
  video.addEventListener('click', function () {
    if (video.paused) { play(); } else { video.pause(); }
  });

  sound.addEventListener('click', function () {
    video.muted = !video.muted;
    var on = !video.muted;
    sound.setAttribute('aria-pressed', String(on));
    soundText.textContent = on ? 'Silenciar' : 'Activar sonido';
  });

  play();
})();
