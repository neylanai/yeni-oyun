const ALL_LETTERS = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ";
const NUM_OPTIONS = 4;

let targetLetter = '';
let score = 0;
let gameActive = true;

const targetLetterElement = document.getElementById('target-letter');
const optionsContainer = document.getElementById('options-container');
const feedbackMessage = document.getElementById('feedback-message');
const nextButton = document.getElementById('next-button');
const scoreElement = document.getElementById('score');

function getRandomLetter(exclude = []) {
    let availableLetters = ALL_LETTERS.split('').filter(l => !exclude.includes(l));
    if (availableLetters.length === 0) {
        // Tüm harfler kullanıldıysa, baştan başla
        availableLetters = ALL_LETTERS.split('');
    }
    const randomIndex = Math.floor(Math.random() * availableLetters.length);
    return availableLetters[randomIndex];
}

function setupNewRound() {
    gameActive = true;
    feedbackMessage.textContent = '';
    nextButton.style.display = 'none';
    optionsContainer.innerHTML = '';

    // Hedef harfi belirle
    targetLetter = getRandomLetter();
    targetLetterElement.textContent = targetLetter;

    // Seçenekleri belirle
    let options = [targetLetter];
    let usedLetters = [targetLetter];

    while (options.length < NUM_OPTIONS) {
        let randomLetter = getRandomLetter(usedLetters);
        options.push(randomLetter);
        usedLetters.push(randomLetter);
    }

    // Seçenekleri karıştır
    options.sort(() => Math.random() - 0.5);

    // Seçenek butonlarını oluştur
    options.forEach(letter => {
        const button = document.createElement('button');
        button.textContent = letter;
        button.classList.add('letter-option');
        button.onclick = () => handleGuess(letter, button);
        optionsContainer.appendChild(button);
    });
}

function handleGuess(guessedLetter, button) {
    if (!gameActive) return;

    gameActive = false;
    
    // Tüm butonları devre dışı bırak
    document.querySelectorAll('.letter-option').forEach(btn => {
        btn.classList.add('disabled');
    });

    if (guessedLetter === targetLetter) {
        feedbackMessage.textContent = 'Doğru! Harika!';
        feedbackMessage.classList.remove('incorrect');
        feedbackMessage.classList.add('correct');
        button.style.backgroundColor = '#3cb371'; // Doğru cevap rengi
        score++;
    } else {
        feedbackMessage.textContent = `Yanlış. Doğru harf "${targetLetter}" idi.`;
        feedbackMessage.classList.remove('correct');
        feedbackMessage.classList.add('incorrect');
        button.style.backgroundColor = '#ff4500'; // Yanlış cevap rengi

        // Doğru cevabı vurgula
        document.querySelectorAll('.letter-option').forEach(btn => {
            if (btn.textContent === targetLetter) {
                btn.style.backgroundColor = '#3cb371';
            }
        });
    }

    scoreElement.textContent = score;
    nextButton.style.display = 'block';
}

nextButton.onclick = setupNewRound;

// Oyunu başlat
setupNewRound();
