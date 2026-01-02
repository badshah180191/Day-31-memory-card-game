const gameContainer = document.getElementById('game-container');
const resetBtn = document.getElementById('reset-btn');
const movesDisplay = document.getElementById('moves');

let cards = ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼'];
let cardValues = [...cards, ...cards];
let flippedCards = [];
let moves = 0;


function shuffleCards() {
    cardValues.sort(() => 0.5 - Math.random());
}

function typeMessage(element, message, speed = 50) {
    element.innerText = '';
    let i = 0;
    const interval = setInterval(() => {
        element.innerText += message[i];
        i++;
        if(i >= message.length) clearInterval(interval);
    }, speed);
}

function createCards() {
    gameContainer.innerHTML = '';
    cardValues.forEach((value, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = value;
        card.innerText = '';
        card.addEventListener('click', flipCard);
        gameContainer.appendChild(card);
    });
    moves = 0;
    movesDisplay.innerText = `Moves: ${moves}`;
}

function flipCard() {
    if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
        this.classList.add('flipped');
        this.innerText = this.dataset.value;
        flippedCards.push(this);

        this.style.boxShadow = "0 0 20px gold";

        if (flippedCards.length === 2) {
            moves++;
            movesDisplay.innerText = `Moves: ${moves}`;
            checkMatch();
        }
    }
}

// Check for match
function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.value === card2.dataset.value) {
        card1.style.backgroundColor = "#28a745";
        card2.style.backgroundColor = "#28a745";
        flippedCards = [];
        checkWin();
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.innerText = '';
            card2.innerText = '';
            card1.style.boxShadow = "none";
            card2.style.boxShadow = "none";
            flippedCards = [];
        }, 800);
    }
}

// Check win
function checkWin() {
    const allFlipped = document.querySelectorAll('.card.flipped');
    if (allFlipped.length === cardValues.length) {
        setTimeout(() => {
            const messageEl = document.createElement('p');
            messageEl.style.fontSize = "20px";
            messageEl.style.fontWeight = "bold";
            gameContainer.appendChild(messageEl);
            typeMessage(messageEl, `🎉 Congratulations! You won in ${moves} moves!`, 50);
        }, 200);
    }
}

resetBtn.addEventListener('click', () => {
    shuffleCards();
    createCards();
});

shuffleCards();
createCards();
