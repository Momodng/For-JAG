
// === CREATE STARS ===
function createStars() {
    for(let i=0; i<100; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(star);
    }
}

// === CREATE FLOATING HEARTS ===
function createHearts() {
    const hearts = ['❤️', '💖', '💜', '💙', '💚', '💛', '🧡', '💝', '💗', '💓'];
    const colors = ['#ff69b4', '#ff1493', '#ff6347', '#ffa500', '#ffff00', '#9acd32', '#00fa9a', '#00ffff', '#1e90ff', '#ba55d3'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        const randIndex = Math.floor(Math.random() * hearts.length);
        heart.innerHTML = hearts[randIndex];
        heart.style.color = colors[randIndex];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 7000);
    }, 300);
}

// === CONFETTI EXPLOSION ===
function createConfetti() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff8800', '#ff0088', '#ffffff'];
    for(let i = 0; i < 150; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            const color = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.background = color;
            confetti.style.color = color;
            confetti.style.left = 50 + (Math.random() * 300 - 150) + 'px';
            confetti.style.top = '50%';
            confetti.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }, i * 20);
    }
}

// === SOUND EFFECT ===
function playSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 523.25;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.8);

        setTimeout(() => {
            const osc2 = audioContext.createOscillator();
            osc2.connect(gainNode);
            osc2.frequency.value = 659.25;
            osc2.type = 'sine';
            osc2.start();
            osc2.stop(audioContext.currentTime + 0.8);
        }, 100);
        
        setTimeout(() => {
            const osc3 = audioContext.createOscillator();
            osc3.connect(gainNode);
            osc3.frequency.value = 783.99;
            osc3.type = 'sine';
            osc3.start();
            osc3.stop(audioContext.currentTime + 1);
        }, 200);

    } catch(e) {
        console.log("Sound ready");
    }
}

// === MAIN FUNCTION: SHOW LOVE ===
function showLove() {
    const messages = [
        "👑 YOU ARE THE BEST! 👑",
        "❤️ THANKS FOR YOUR FRIENDSHIP! 🤝",
        "💪 WE ARE LEGENDARY! 🚀",
        "🌟 BEST FRIENDS FOR LIFE! 💫",
        "✨ YOU MAKE THE WORLD BEAUTIFUL! 🌍❤️",
        "💞 DOLA & YOU = FOREVER! 💞"
    ];
    
    const msgElement = document.getElementById('message');
    msgElement.classList.remove('hidden');
    msgElement.innerHTML = messages[Math.floor(Math.random() * messages.length)];
    
    // Trigger all effects
    createConfetti();
    playSound();
    
    // Button animation
    const btn = event.target;
    btn.style.transform = "scale(0.95)";
    setTimeout(() => btn.style.transform = "", 200);
}

// === START EVERYTHING WHEN PAGE LOADS ===
window.onload = function() {
    createStars();
    createHearts();
};
