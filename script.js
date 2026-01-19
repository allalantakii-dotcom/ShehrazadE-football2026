// 1. SYSTEM INITIALIZATION & AUDIO
const gate = document.getElementById('entrance-gate');
const initBtn = document.getElementById('init-btn');
const music = document.getElementById('bg-music');

initBtn.addEventListener('click', () => {
    // Standard volume
    music.volume = 0.3;
    
    // GitHub/Mobile Audio Playback Fix
    const playPromise = music.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            console.log("Audio started successfully");
        }).catch(error => {
            console.log("Audio playback failed. User interaction required or path incorrect.");
        });
    }
    
    gate.classList.add('gate-hidden');
});

// 2. 3D MOUSE PARALLAX (Optimized for performance)
// We wrap this in a check so it doesn't run on touch devices (phones) to prevent lag
if (window.innerWidth > 1024) {
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.glass, .winner-box, .stat-card');
        const x = (window.innerWidth / 2 - e.pageX) / 50;
        const y = (window.innerHeight / 2 - e.pageY) / 50;
        
        cards.forEach(card => {
            card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
        });
    });
}

// 3. MODAL LOGIC
function openRules() { 
    document.getElementById('rulesModal').style.display = 'flex'; 
    document.body.style.overflow = 'hidden'; // Stop scrolling when rules are open
}

function closeRules() { 
    document.getElementById('rulesModal').style.display = 'none'; 
    document.body.style.overflow = 'auto'; // Re-enable scrolling
}

// Close Modal if user clicks outside the content box
window.onclick = function(event) {
    const modal = document.getElementById('rulesModal');
    if (event.target == modal) {
        closeRules();
    }
}

// 4. REGISTRATION HANDLER (Formspree + WhatsApp + UI Switch)
const regForm = document.getElementById('regForm');

if(regForm) {
    regForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Disable button to prevent double clicks
        const submitBtn = regForm.querySelector('button');
        submitBtn.disabled = true;
        submitBtn.innerText = "UPLOADING...";

        // Collect Data
        const fName = document.getElementById('p_firstName').value;
        const lName = document.getElementById('p_lastName').value;
        const email = document.getElementById('p_email').value;
        const konami = document.getElementById('p_konamiID').value;
        const phone = document.getElementById('p_phone').value;
        const regID = "SHR-" + Math.floor(10000 + Math.random() * 90000);

        // 1. SEND TO FORMSPREE (Runs in background)
        const formspreeEndpoint = "https://formspree.io/f/xaqqovpe"; 

        fetch(formspreeEndpoint, {
            method: 'POST',
            headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({
                Registration_ID: regID,
                Full_Name: fName + " " + lName,
                Email: email,
                Konami_ID: konami,
                WhatsApp: phone
            })
        }).catch(err => console.log("Formspree Error: ", err));

        // 2. WHATSAPP REDIRECTION (Immediate)
        const adminNum = "212695031414"; 
        const message = `*SHAHERAZZAD 2026 REGISTRATION*%0A` +
                        `----------------------------%0A` +
                        `*ID:* ${regID}%0A` +
                        `*NAME:* ${fName} ${lName}%0A` +
                        `*KONAMI:* ${konami}%0A` +
                        `*WHATSAPP:* ${phone}%0A` +
                        `----------------------------%0A` +
                        `I am ready for the payment verification.`;

        // Redirect to WhatsApp
        setTimeout(() => {
            window.location.href = `https://api.whatsapp.com/send?phone=${adminNum}&text=${message}`;
        }, 1000);

        // 3. SHOW SUCCESS UI
        document.getElementById('regForm').style.display = 'none';
        document.getElementById('thank-you-content').style.display = 'block';
        
        // Scroll to top of the success message for mobile users
        document.getElementById('registration').scrollIntoView({ behavior: 'smooth' });
    });
}