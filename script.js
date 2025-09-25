// Palabras de amor que caerán como lluvia
const loveWords = [
    "Te amo ❤️",
    "My love 💕",
    "Eres mi princesa 👑",
    "Me encantas 😍",
    "Amor de mi vida 💖",
    "❤️",
    "💕",
    "💖",
    "💝",
    "🌹",
    "Te adoro",
    "Mi cielo",
    "Precious",
    "Beautiful",
    "Forever yours",
    "Mi amor",
    "Corazón mío",
    "My queen 👸",
    "Eres perfecta ✨",
    "I love you"
];

// Contenedor donde caerán las palabras
const rainContainer = document.getElementById('rainContainer');

// Función para crear una palabra que cae
function createFallingWord() {
    const word = document.createElement('div');
    const randomWord = loveWords[Math.floor(Math.random() * loveWords.length)];
    
    word.classList.add('love-word');
    word.textContent = randomWord;
    
    // Agregar clases de tamaño aleatorio
    const sizes = ['small', 'medium', 'large'];
    const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
    word.classList.add(randomSize);
    
    // Clase especial para corazones
    if (randomWord === "❤️" || randomWord === "💕" || randomWord === "💖" || randomWord === "💝") {
        word.classList.add('heart');
    }
    
    // Posición horizontal aleatoria
    const randomX = Math.random() * (window.innerWidth - 200);
    word.style.left = randomX + 'px';
    
    // Duración de caída aleatoria
    const fallDuration = Math.random() * 3 + 4; // Entre 4 y 7 segundos
    word.style.animationDuration = `3s, ${fallDuration}s`;
    
    // Agregar al contenedor
    rainContainer.appendChild(word);
    
    // Eliminar la palabra después de que termine la animación
    setTimeout(() => {
        if (rainContainer.contains(word)) {
            rainContainer.removeChild(word);
        }
    }, fallDuration * 1000);
}

// Función para crear múltiples palabras
function createWordRain() {
    const wordsCount = Math.random() * 3 + 2; // Entre 2 y 5 palabras por vez
    
    for (let i = 0; i < wordsCount; i++) {
        setTimeout(() => {
            createFallingWord();
        }, i * 200); // Pequeño retraso entre palabras
    }
}

// Iniciar la lluvia de palabras
function startLoveRain() {
    createWordRain();
    
    // Repetir cada cierto tiempo
    const interval = Math.random() * 1000 + 800; // Entre 0.8 y 1.8 segundos
    setTimeout(startLoveRain, interval);
}

// Función para ajustar al cambiar el tamaño de ventana
function handleResize() {
    // Limpiar palabras existentes si es necesario
    const existingWords = rainContainer.querySelectorAll('.love-word');
    existingWords.forEach(word => {
        const rect = word.getBoundingClientRect();
        if (rect.left > window.innerWidth) {
            word.style.left = (Math.random() * (window.innerWidth - 200)) + 'px';
        }
    });
}

// Event listeners
window.addEventListener('resize', handleResize);

// Iniciar cuando la página carga
document.addEventListener('DOMContentLoaded', () => {
    // Pequeño retraso para que cargue todo
    setTimeout(startLoveRain, 500);
});

// Funcionalidad extra: crear explosión de corazones al hacer clic
document.addEventListener('click', (e) => {
    // Crear múltiples corazones desde el punto de clic
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('love-word', 'heart');
            heart.textContent = '❤️';
            
            // Posición cerca del clic
            const clickX = e.clientX + (Math.random() * 100 - 50);
            const clickY = e.clientY;
            
            heart.style.left = clickX + 'px';
            heart.style.top = clickY + 'px';
            heart.style.animationDuration = '3s, 3s';
            
            rainContainer.appendChild(heart);
            
            setTimeout(() => {
                if (rainContainer.contains(heart)) {
                    rainContainer.removeChild(heart);
                }
            }, 3000);
        }, i * 100);
    }
});