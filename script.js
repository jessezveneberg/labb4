// 1. Спливаюче вікно
document.getElementById('infoBtn').addEventListener('click', () => {
    alert('Курси тривають 8 тижнів і включають практичні проєкти з енергозбереження!');
});

// 2. Пасхалка: 3 кліки на заголовок
let clickCount = 0;
document.getElementById('logo').addEventListener('click', () => {
    clickCount++;
    if (clickCount === 3) {
        alert('🎉 Пасхалка знайдена! Ви любите екологію!');
        clickCount = 0;
    }
});

// 3. Перевірка файлу
document.getElementById('fileUpload').addEventListener('change', function() {
    const file = this.files[0];
    const status = document.getElementById('fileStatus');
    if (file) {
        const validTypes = ['image/jpeg', 'image/png'];
        if (validTypes.includes(file.type)) {
            status.textContent = `Файл "${file.name}" готовий до завантаження!`;
            status.style.color = 'green';
        } else {
            status.textContent = 'Будь ласка, завантажте зображення у форматі JPG або PNG.';
            status.style.color = 'red';
        }
    }
});

// 4. Конвертер температури
document.getElementById('convertBtn').addEventListener('click', () => {
    const celsius = parseFloat(document.getElementById('celsius').value);
    const resultEl = document.getElementById('result');
    if (isNaN(celsius)) {
        resultEl.textContent = 'Будь ласка, введіть коректне число.';
        resultEl.style.color = 'red';
    } else {
        const fahrenheit = (celsius * 9/5) + 32;
        resultEl.innerHTML = `${celsius}°C = <strong>${fahrenheit.toFixed(1)}°F</strong>`;
        resultEl.style.color = 'black';
    }
});

// 5. Гра "Вгадай число"
const secretNumber = Math.floor(Math.random() * 10) + 1;
document.getElementById('guessBtn').addEventListener('click', () => {
    const guess = parseInt(document.getElementById('guessInput').value);
    const resultEl = document.getElementById('gameResult');
    if (isNaN(guess) || guess < 1 || guess > 10) {
        resultEl.textContent = 'Введіть число від 1 до 10!';
        resultEl.style.color = 'red';
    } else if (guess === secretNumber) {
        resultEl.textContent = '🎉 Вітаємо! Ви вгадали!';
        resultEl.style.color = 'green';
    } else {
        resultEl.textContent = `Ні, правильна відповідь — ${secretNumber}. Спробуйте ще!`;
        resultEl.style.color = 'orange';
    }
});