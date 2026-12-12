const preloader = document.getElementById('preloader');
const intro = document.getElementById('intro');
const introVideo = document.getElementById('introVideo');
const enterWrap = document.getElementById('enterWrap');
const enterButton = document.getElementById('enterButton');
const profile = document.getElementById('profile');
const profileVideo = document.getElementById('profileVideo');
const music = document.getElementById('backgroundMusic');
const soundButton = document.getElementById('soundButton');
const heartLayer = document.getElementById('heartLayer');

// La mariposa y el nombre se muestran primero.
window.addEventListener('load', () => {
  setTimeout(() => {
    preloader.classList.add('hidden');
    intro.classList.remove('hidden');
    introVideo.currentTime = 0;
    introVideo.play().catch(() => showEnterButton());
  }, 4400);
});

function showEnterButton() {
  enterWrap.classList.remove('hidden');
}
introVideo.addEventListener('ended', showEnterButton);
// Si el navegador no dispara ended por alguna razón, mostramos el botón al terminar el tiempo del clip.
setTimeout(() => { if (!intro.classList.contains('hidden')) showEnterButton(); }, 6500);

function heartExplosion(x, y) {
  const hearts = ['♡','♥','💛','💗','✨','🦋'];
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('span');
    heart.className = 'burst-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.setProperty('--x', `${(Math.random() - .5) * 420}px`);
    heart.style.setProperty('--y', `${(Math.random() - .7) * 420}px`);
    heart.style.setProperty('--r', `${(Math.random() - .5) * 100}deg`);
    heartLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 1400);
  }
}

enterButton.addEventListener('click', async (event) => {
  const rect = enterButton.getBoundingClientRect();
  heartExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2);
  // La reproducción de audio se inicia directamente a partir de este clic del visitante.
  try { music.volume = 0; await music.play(); } catch (error) { console.warn('El navegador no permitió iniciar el audio:', error); }
  profile.classList.remove('hidden');
  profileVideo.currentTime = 0;
  profileVideo.play().catch(() => {});
  intro.classList.add('leaving');
  setTimeout(() => { intro.classList.add('hidden'); }, 650);
  let volume = 0;
  const fade = setInterval(() => {
    volume = Math.min(1, volume + .05);
    music.volume = volume;
    if (volume >= 1) clearInterval(fade);
  }, 110);
});

soundButton.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); soundButton.innerHTML = '♫ <span>SONIDO</span>'; } catch (e) { console.warn(e); }
  } else {
    music.pause();
    soundButton.innerHTML = '♫ <span>ACTIVAR</span>';
  }
});
