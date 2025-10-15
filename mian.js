// Select elements
const showBtn = document.getElementById('showBtn');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');

// Open popup
showBtn.addEventListener('click', () => {
  overlay.classList.add('open');
});

// Close popup (close button)
closeBtn.addEventListener('click', () => {
  overlay.classList.remove('open');
});

// Close when clicking outside the card
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    overlay.classList.remove('open');
  }
});

// Close on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    overlay.classList.remove('open');
  }
});

