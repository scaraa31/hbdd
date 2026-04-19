'use strict';

/* ================================
   PAGE NAVIGATION
================================ */
let currentPage = 'page-welcome';

function goToPage(targetId) {
  const current = document.getElementById(currentPage);
  const target = document.getElementById(targetId);

  if (!current || !target) return;

  current.classList.remove('active');
  target.classList.add('active');

  currentPage = targetId;

  if (targetId === 'page-message') {
    startTyping();
  }
}

/* ================================
   TYPING EFFECT
================================ */
const message = `Happy Birthday My Love ❤️

Semoga semua hal baik datang ke hidup kamu.
Aku selalu ada buat kamu ✨`;

function startTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  el.textContent = '';
  let i = 0;

  function type() {
    if (i < message.length) {
      el.textContent += message[i];
      i++;
      setTimeout(type, 40);
    }
  }

  type();
}

/* ================================
   SIMPLE CANVAS GAME (DEMO)
================================ */
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

let x = 150;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.font = "30px Arial";
  ctx.fillText("❤️", x, 100);
}

document.addEventListener('keydown', (e) => {
  if (currentPage !== 'page-game') return;

  if (e.key === 'ArrowLeft') x -= 10;
  if (e.key === 'ArrowRight') x += 10;

  draw();
});

/* ================================
   INIT
================================ */
window.onload = () => {
  draw();
};