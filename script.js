// the sound
const audio = new AudioContext();
addEventListener('pointerdown', () => audio.resume());

function tone(freq, time = .2, type = 'sine') {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const end = audio.currentTime + time;
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(.2, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, end);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(end);
}

// the page elements
const cancel = document.querySelector('#cancel');
const stay = document.querySelector('#stay');
const count = document.querySelector('#count');
const done = document.querySelector('#done');
const labels = ['Are you sure?', 'Really?', 'Think again…',
  'Come back!', 'No way!', 'Please stay 🥺', 'Never!'];
let tries = 0, size = 1, grow = 1, trap = false;

// it starts below the green one
const r = stay.getBoundingClientRect();
cancel.style.left = r.left + (r.width - cancel.offsetWidth) / 2 + 'px';
cancel.style.top = r.bottom + 24 + 'px';

// mouse got close? run away!
function near(e) {
  for (const b of document.querySelectorAll('.cancel')) {
    // use where it's jumping to, not mid-animation
    const dx = e.clientX - parseFloat(b.style.left) - b.offsetWidth / 2;
    const dy = e.clientY - parseFloat(b.style.top) - b.offsetHeight / 2;
    if (Math.hypot(dx, dy) > 110) continue;
    if (b !== cancel) pop(b);
    else if (trap) takeOver();
    else run(e);
  }
}
addEventListener('pointermove', near);
addEventListener('pointerdown', near);

// jump away, harder every try
function run(e) {
  tries++;
  count.textContent = 'tries: ' + tries;
  tone(300 + tries * 45, .15, 'triangle');
  if (tries === 14) trap = true;
  if (tries >= 3) cancel.textContent = trap ? 'Fine…'
    : labels[(tries - 3) % labels.length];
  if (tries >= 5) size = Math.max(.6, size - .08);
  if (tries >= 7) stay.style.transform = `scale(${grow += .1})`;
  if (tries === 9) decoys();
  const min = Math.min(350, innerWidth / 2);
  let x, y;
  do {
    x = 30 + Math.random() * (innerWidth - 60 - cancel.offsetWidth);
    y = 30 + Math.random() * (innerHeight - 60 - cancel.offsetHeight);
  } while (Math.hypot(x - e.clientX, y - e.clientY) < min);
  cancel.style.left = x + 'px';
  cancel.style.top = y + 'px';
  cancel.style.transform = `scale(${size})`;
}

// 3 fake buttons to confuse you
function decoys() {
  for (let i = 0; i < 3; i++) {
    const fake = cancel.cloneNode(true);
    fake.removeAttribute('id');
    fake.style.left = Math.random() * (innerWidth - 220) + 'px';
    fake.style.top = Math.random() * (innerHeight - 90) + 'px';
    document.body.append(fake);
  }
}

// the fake one pops
function pop(fake) {
  fake.classList.remove('cancel');
  fake.textContent = '😜';
  fake.style.opacity = 0;
  tone(1200, .1, 'square');
  setTimeout(() => fake.remove(), 300);
}

// the trap: green jumps over Cancel
function takeOver() {
  if (stay.style.zIndex) return;
  const a = stay.getBoundingClientRect();
  const x = parseFloat(cancel.style.left) + cancel.offsetWidth / 2;
  const y = parseFloat(cancel.style.top) + cancel.offsetHeight / 2;
  const dx = x - a.left - a.width / 2, dy = y - a.top - a.height / 2;
  stay.style.zIndex = 10;
  stay.style.transform = `translate(${dx}px, ${dy}px) scale(${grow})`;
  tone(150, .5, 'sawtooth');
}

// clicked green: renewed!
stay.onclick = () => {
  done.hidden = false;
  tone(1318, .15, 'triangle');
  setTimeout(() => tone(1568, .5, 'triangle'), 120);
  tone(55, 1.2, 'sawtooth');
};
