const flashcard = document.getElementById('flashcard');
const frontInput = document.getElementById('frontInput');
const backInput = document.getElementById('backInput');
const addCardBtn = document.getElementById('addCardBtn');
const flipBtn = document.getElementById('flipBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const streakCounter = document.getElementById('streakCounter');
const deckNameInput = document.getElementById('deckName');
const createDeckBtn = document.getElementById('createDeckBtn');
const deckSelect = document.getElementById('deckSelect');
const loadDeckBtn = document.getElementById('loadDeckBtn');

let currentDeck = [];
let currentIndex = 0;
let streak = 0;

// Initialize decks from localStorage
let decks = JSON.parse(localStorage.getItem('decks')) || {};

// Render deck select options
function renderDeckOptions() {
  deckSelect.innerHTML = '';
  Object.keys(decks).forEach(deck => {
    const option = document.createElement('option');
    option.value = deck;
    option.textContent = deck;
    deckSelect.appendChild(option);
  });
}
renderDeckOptions();

// Create deck
createDeckBtn.addEventListener('click', () => {
  const name = deckNameInput.value.trim();
  if (name && !decks[name]) {
    decks[name] = [];
    localStorage.setItem('decks', JSON.stringify(decks));
    renderDeckOptions();
    deckNameInput.value = '';
    alert(`Deck "${name}" created!`);
  } else {
    alert('Invalid or existing deck name.');
  }
});

// Load deck
loadDeckBtn.addEventListener('click', () => {
  const selectedDeck = deckSelect.value;
  if (selectedDeck && decks[selectedDeck]) {
    currentDeck = decks[selectedDeck];
    currentIndex = 0;
    streak = 0;
    streakCounter.textContent = streak;
    updateCard();
  }
});

// Add card
addCardBtn.addEventListener('click', () => {
  const front = frontInput.value.trim();
  const back = backInput.value.trim();
  if (front && back && deckSelect.value) {
    const card = { front, back };
    currentDeck.push(card);
    decks[deckSelect.value] = currentDeck;
    localStorage.setItem('decks', JSON.stringify(decks));
    frontInput.value = '';
    backInput.value = '';
    updateCard();
  } else {
    alert('Please fill in front and back and select a deck.');
  }
});

// Update card display
function updateCard() {
  if (currentDeck.length === 0) {
    flashcard.querySelector('.front').textContent = 'No cards';
    flashcard.querySelector('.back').textContent = '';
    return;
  }
  flashcard.querySelector('.front').textContent = currentDeck[currentIndex].front;
  flashcard.querySelector('.back').textContent = currentDeck[currentIndex].back;
  flashcard.classList.remove('flipped');
}

// Flip card
flipBtn.addEventListener('click', () => {
  flashcard.classList.toggle('flipped');
});

// Next / Previous
nextBtn.addEventListener('click', () => {
  if (currentDeck.length === 0) return;
  currentIndex = (currentIndex + 1) % currentDeck.length;
  streak++;
  streakCounter.textContent = streak;
  updateCard();
});

prevBtn.addEventListener('click', () => {
  if (currentDeck.length === 0) return;
  currentIndex = (currentIndex - 1 + currentDeck.length) % currentDeck.length;
  streak++;
  streakCounter.textContent = streak;
  updateCard();
});

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') nextBtn.click();
  if (e.key === 'ArrowLeft') prevBtn.click();
  if (e.key === ' ') {
    e.preventDefault();
    flipBtn.click();
  }
});

updateCard();
