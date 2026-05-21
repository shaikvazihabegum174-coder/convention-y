// Master Slide Rotator Engine
function nextSlide(slideNumber) {
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });
    const target = document.getElementById('slide' + slideNumber);
    if(target) {
        target.classList.add('active');
    }
}

// Slide 3: Quiz Animation Choice & Runaway "NO" Button
function answerQuiz(choice) {
    if (choice === 'yes') {
        // Trigger sweet confetti explosion across screen
        confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
        setTimeout(() => { nextSlide(4); }, 800);
    } else {
        // Safe fall-through fallback
        document.getElementById('quizQuestion').innerHTML = "HMPH! HOW DARE YOU?! 😡<br>Try again!";
        document.getElementById('quizBtnContainer').innerHTML = `<button class="cute-btn" onclick="answerQuiz('yes')">TRY AGAIN 💝</button>`;
    }
}

// Playful feature: button jumps away when she tries to hover over NO
function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    if (!noBtn) return;
    
    // Generate random coordinate placements within the box range
    const randomX = Math.floor(Math.random() * 160) - 80;
    const randomY = Math.floor(Math.random() * 40) - 20;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

// Slide 4: Envelope Overlay Popup Generators
function openPopup(type) {
    const modal = document.getElementById('modal');
    const body = document.getElementById('modalBody');
    if(!modal || !body) return;
    
    modal.style.display = 'flex';
    
    if(type === 'coupons') {
        body.innerHTML = `
            <h3 style="color:#ff477e; font-size:1.5rem; margin-bottom:15px;">🎟️ Birthday Coupons</h3>
            <p style="font-style:italic; margin-bottom:15px; color:#666;">Valid forever, redeemable anytime!</p>
            <div style="background:#fff5f7; border:2px dashed #ff477e; padding:12px; margin-bottom:10px; border-radius:10px; font-weight:bold;">✨ EK DIN KE LIYE CHUP RAHU</div>
            <div style="background:#fff5f7; border:2px dashed #ff477e; padding:12px; margin-bottom:10px; border-radius:10px; font-weight:bold;">🍿HORROR MOVIE TOGETHER</div>
            <div style="background:#fff5f7; border:2px dashed #ff477e; padding:12px; border-radius:10px; font-weight:bold;">💫 ANY OTHER WISH YOU WANT</div>
        `;
    } else if(type === 'flowers') {
        body.innerHTML = `
            <h3 style="color:#ff477e; font-size:1.5rem; margin-bottom:15px;">💐 Virtual Bouquet</h3>
            <p style="font-size:1.1rem; line-height:1.6; color:#4a4a4a;">
                Flowers for you, my lady! 🌹🌸🌷<br><br>
                Since I can't give them to you in person right now, here is a special digital bundle that will never wither!
            </p>
        `;
    }
    // Light decorative burst on open
    confetti({ particleCount: 35, spread: 50 });
}

function closePopup() {
    const modal = document.getElementById('modal');
    if(modal) modal.style.display = 'none';
}

function closePopupOnBackdrop(event) {
    if(event.target.id === 'modal') {
        closePopup();
    }
}