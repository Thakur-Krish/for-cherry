/* =====================================================
   GLOBAL MUSIC SYSTEM (REAL FIX)
===================================================== */

let music;
let userInteracted = false;

// function initMusic() {
//   if (!music) {
//     music = new Audio('assets/audio/theme.mp3');
//     music.loop = true;
//     music.volume = 0.4;
//   }
// }

/* Save music state */
function saveMusicState() {
  if (!music) return;
  localStorage.setItem('musicTime', music.currentTime);
  localStorage.setItem('musicWasPlaying', !music.paused);
}

/* Restore music (but don't autoplay illegally) */
function restoreMusicState() {
  initMusic();

  const time = localStorage.getItem('musicTime');
  if (time) music.currentTime = parseFloat(time);
}

/* Start music ONLY after interaction */
function resumeMusicIfAllowed() {
  if (userInteracted) return;
  userInteracted = true;

  const wasPlaying = localStorage.getItem('musicWasPlaying');
  if (wasPlaying === 'true') {
    music.play().catch(() => {});
  }
}

/* Toggle button */
function toggleMusic(btn) {
  initMusic();

  if (music.paused) {
    music.play();
    btn.innerText = '⏸ Music';
  } else {
    music.pause();
    btn.innerText = '▶ Music';
  }

  saveMusicState();
}

/* EVENTS */
window.addEventListener('beforeunload', saveMusicState);

window.addEventListener('load', restoreMusicState);

/* USER INTERACTION UNLOCK */
document.addEventListener('click', resumeMusicIfAllowed, { once: true });
document.addEventListener('touchstart', resumeMusicIfAllowed, { once: true });



// page tansaction

// function goToPage(url) {
//   document.body.classList.add('fade-out');
//   setTimeout(() => {
//     window.location.href = url;
//   }, 700);
// }

// /* Fade-in on load */
// window.addEventListener('load', () => {
//   document.body.style.opacity = '0';
//   requestAnimationFrame(() => {
//     document.body.style.opacity = '1';
//   });
// });

// document.addEventListener('DOMContentLoaded', () => {
//   const links = document.querySelectorAll('a[data-go]');

//   links.forEach(link => {
//     link.addEventListener('click', e => {
//       e.preventDefault(); // stop default jump
//       const url = link.getAttribute('data-go');
//       goToPage(url);
//     });
//   });
// });



function goToPage(url){
  const overlay = document.getElementById('page-transition');
  if(!overlay) return window.location.href = url;

  overlay.classList.add('active');

  // thoda delay taaki blend dikhe
  setTimeout(() => {
    window.location.href = url;
  }, 900);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[data-go]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      goToPage(link.dataset.go);
    });
  });

  // page load pe overlay ko hatao smoothly
  const overlay = document.getElementById('page-transition');
  if(overlay){
    setTimeout(() => overlay.classList.remove('active'), 300);
  }
});


