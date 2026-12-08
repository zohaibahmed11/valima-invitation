const basmala = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
const verse = 'And among His signs is that He created for you spouses from among yourselves, so that you may find tranquility in them, and He placed between you affection and mercy.';
const scenes = [
  {
    caption: 'The palace gardens', kicker: 'A wedding invitation', title: ['Valima', 'Reception'],
    message: 'Mr. & Mrs. Zulfiqar Ahmed invite you to celebrate the marriages of their beloved sons, Zohaib and Shoaib.',
    action: 'Open invitation'
  },
  {
    caption: 'The invitation', kicker: 'Together with our families', title: ['Two couples,', 'one evening'],
    message: 'Please join us for the Valima reception of Zohaib & Zahra and Shoaib & Laiba.',
    action: 'Approach the gates'
  },
  {
    caption: 'The golden gates', kicker: 'At the palace gates', title: ['A little', 'closer'],
    message: 'Touch the golden doors to enter the courtyard.',
    action: 'Open the gates'
  },
  {
    caption: 'Inside the courtyard', kicker: 'A warm welcome', title: ['Come', 'inside'],
    message: 'The Ahmed family welcomes you with open hearts.',
    action: 'Read the blessing'
  },
  {
    caption: 'Bismillah', kicker: 'In the name of Allah', title: ['With His', 'blessing'],
    message: 'In the name of Allah, the Most Compassionate, the Most Merciful.',
    action: 'Read the verse'
  },
  {
    caption: 'Surah Ar-Rum', kicker: 'Surah Ar-Rum · 30:21', title: ['Affection', '& mercy'],
    message: 'An excerpt from the Qur’an, chosen for this celebration of marriage.',
    action: 'View reception details'
  }
];
const gallery = document.querySelector('.gallery');
const inscription = document.querySelector('#inscription');
const next = document.querySelector('#next');
const gate = document.querySelector('#touch-gate');
const markers = document.querySelector('.markers');
const back = document.querySelector('#back');
const forward = document.querySelector('#forward');
const numbers = ['I', 'II', 'III', 'IV', 'V', 'VI'];
let current = 0;

function addText(tag, text, className, parent = inscription) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function setScene(index) {
  current = index;
  const scene = scenes[index];
  gallery.dataset.scene = String(index);
  gallery.classList.toggle('reveal', index === 3);
  gate.hidden = index !== 2;
  document.querySelector('.view-name').textContent = scene.caption;
  document.querySelector('.plate-number').textContent = numbers[index] + ' / VI';
  document.querySelector('#kicker').textContent = scene.kicker;
  const title = document.querySelector('#title');
  title.replaceChildren(scene.title[0] + ' ');
  addText('em', scene.title[1], '', title);
  document.querySelector('#message').textContent = scene.message;
  next.firstChild.textContent = scene.action + ' ';
  inscription.replaceChildren();
  if (index === 1) {
    addText('span', '❦', 'flourish');
    const heading = addText('strong', 'Valima', '');
    addText('em', 'Reception', '', heading);
    addText('span', '✧', 'flourish');
  } else if (index === 4) {
    const text = addText('p', basmala, 'arabic');
    text.lang = 'ar';
    text.dir = 'rtl';
  } else if (index === 5) {
    addText('p', 'Surah Ar-Rum · 30:21', 'source');
    addText('p', '“' + verse + '”', 'verse');
  }
  inscription.setAttribute('aria-hidden', index === 1 || index === 4 || index === 5 ? 'false' : 'true');
  Array.from(markers.children).forEach((button, i) => {
    if (i === index) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  back.disabled = index === 0;
  forward.disabled = index === scenes.length - 1;
}
scenes.forEach((scene, index) => {
  const marker = document.createElement('button');
  marker.setAttribute('aria-label', 'Scene ' + (index + 1) + ': ' + scene.caption);
  marker.title = scene.caption;
  marker.addEventListener('click', () => setScene(index));
  markers.append(marker);
});
document.querySelector('.scene-nav').hidden = false;
next.addEventListener('click', (event) => {
  if (current === scenes.length - 1 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  setScene(current + 1);
});
gate.addEventListener('click', () => { setScene(3); next.focus({ preventScroll: true }); });
back.addEventListener('click', () => { if (current > 0) setScene(current - 1); });
forward.addEventListener('click', () => { if (current < scenes.length - 1) setScene(current + 1); });
setScene(0);

function sizeGate() {
  const width = gallery.clientWidth;
  const photoWidth = Math.max(width, gallery.clientHeight * 2 / 3);
  const left = (width - photoWidth) / 2;
  gallery.style.setProperty('--gate-width', photoWidth + 'px');
  gallery.style.setProperty('--gate-height', (photoWidth * 1.5) + 'px');
  gallery.style.setProperty('--gate-left', left + 'px');
  gallery.style.setProperty('--gate-right', (left - width / 2) + 'px');
}
new ResizeObserver(sizeGate).observe(gallery);
sizeGate();

const dialog = document.querySelector('#film-dialog');
const video = dialog.querySelector('video');
document.querySelector('[data-film]').addEventListener('click', (event) => {
  if (typeof dialog.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  dialog.showModal();
  video.play().catch(() => {});
});
document.querySelector('#close-film').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => video.pause());
