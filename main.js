/**
 * FlowZen - Main Interactivity Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    initTimer();
    initAnimations();
    initProgress();
}

/**
 * Focus Mode Timer Logic
 */
function initTimer() {
    const timerDisplay = document.getElementById('timer');
    if (!timerDisplay) return;

    let timeLeft = 25 * 60; // 25 minutes
    let isRunning = false;

    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        // Match the refined display style
        const minStr = minutes.toString().padStart(2, '0');
        const secStr = seconds.toString().padStart(2, '0');
        
        if (timerDisplay.innerHTML.includes('opacity-30')) {
            timerDisplay.innerHTML = `${minStr}<span class="text-3xl opacity-30 mx-1">:</span>${secStr}`;
        } else {
            timerDisplay.innerText = `${minStr}:${secStr}`;
        }
    }

    // Toggle timer logic could be added here if we had a start/stop button
    // For now, it's a visual mock but we can make it tick
    /*
    const timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timerInterval);
        }
    }, 1000);
    */
}

/**
 * Subtle Micro-animations
 */
function initAnimations() {
    const cards = document.querySelectorAll('.apple-shadow');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
            card.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    const buttons = document.querySelectorAll('button, a');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.add('scale-95');
            setTimeout(() => btn.classList.remove('scale-95'), 100);
        });
    });
}

/**
 * Progress Bar Animation
 */
function initProgress() {
    const progressBars = document.querySelectorAll('.h-full.bg-primary');
    progressBars.forEach(bar => {
        const targetWidth = bar.style.width || '0%';
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = targetWidth;
            bar.style.boxShadow = '0 0 10px rgba(0, 206, 209, 0.4)';
            bar.style.transition = 'width 1.5s cubic-bezier(0.65, 0, 0.35, 1)';
        }, 300);
    });
}
