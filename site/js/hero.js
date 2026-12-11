/* Hero background video.
   The video file itself is built to loop seamlessly (scripts/build-hero-video.py: the end
   crossfades back into the start), so the native `loop` attribute does all the work here.
   Reduced motion: pause it; CSS hides it and the poster frame shows instead. */
(function () {
  var video = document.querySelector('.hero-video');
  if (!video) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
})();
