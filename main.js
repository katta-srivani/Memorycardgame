const cards = document.querySelectorAll(".card");
let firstCard, secondCard;
let lockBoard = false;
let matches = 0;

// Shuffle cards when page loads
shuffleCards();

// Add click event to every card
cards.forEach(card => {
    card.addEventListener("click", flipCard);
});

// Flip card function
function flipCard() {
    if (lockBoard) return;               // Prevent clicking while checking
    if (this === firstCard) return;      // Prevent double-clicking same card

    this.classList.add("flip");

    if (!firstCard) {
        firstCard = this;  // store first clicked card
        return;
    }

    secondCard = this;     // store second clicked card
    checkMatch();
}

// Check if two selected cards match
function checkMatch() {
    const firstImg = firstCard.querySelector(".back").src;
    const secondImg = secondCard.querySelector(".back").src;

    if (firstImg === secondImg) {
        // Match found → disable further clicks
        disableCards();
        matches++;
    } else {
        // Not a match → flip back
        unflipCards();
    }
}

// Disable matched cards (keep them flipped)
function disableCards() {
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);

    resetBoard();
}

// Flip back cards if not matched
function unflipCards() {
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove("flip");
        secondCard.classList.remove("flip");

        resetBoard();
    }, 900);
}

// Reset variables after each turn
function resetBoard() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

// SHUFFLING — random order every time
function shuffleCards() {
    cards.forEach(card => {
        let randomPos = Math.floor(Math.random() *  cards.length);
        card.style.order = randomPos;
    });
}

// Restart button logic
document.getElementById("restartBtn").addEventListener("click", () => {
    // Reset everything
    cards.forEach(card => {
        card.classList.remove("flip");
        card.addEventListener("click", flipCard);
    });

    [firstCard, secondCard] = [null, null];
    lockBoard = false;
    matches = 0;

    shuffleCards();
});
