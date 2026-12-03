// ==========================================================================
// 🧭 PART 1: Top Main Nav Bar Views Router (With Micro-Delay Animation Fix)
// ==========================================================================
const navButtons = document.querySelectorAll('.nav-btn');
const pageViews = document.querySelectorAll('.page-view');

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        navButtons.forEach(btn => btn.classList.remove('active'));
        pageViews.forEach(view => view.classList.remove('active'));
        
        button.classList.add('active');
        const targetId = button.getAttribute('data-target');
        const targetView = document.getElementById(targetId);
        
        // Temporarily reset view state coordinates to trick browser rendering engines
        targetView.style.opacity = '0';
        targetView.classList.add('active');
        
        // A 20ms timeout guarantees the top-to-bottom fade glide animation triggers visibly
        setTimeout(() => {
            targetView.style.opacity = '';
        }, 20);
    });
});

// ==========================================================================
// 🔍 PART 2: Sidebar Insight Widget Toggle Switch Logic
// ==========================================================================
const subButtons = document.querySelectorAll('.sub-widget-btn');
const subContents = document.querySelectorAll('.sub-content');
const displayPanel = document.querySelector('.widget-display-panel');

subButtons.forEach(button => {
    button.addEventListener('click', () => {
        const isAlreadyActive = button.classList.contains('active');
        
        subButtons.forEach(btn => btn.classList.remove('active'));
        subContents.forEach(content => content.classList.remove('active'));
        displayPanel.classList.remove('open');
        
        if (!isAlreadyActive) {
            button.classList.add('active');
            displayPanel.classList.add('open');
            
            const targetSubId = button.getAttribute('data-sub');
            const targetContent = document.getElementById(targetSubId);
            
            targetContent.style.opacity = '0';
            targetContent.classList.add('active');
            
            setTimeout(() => {
                targetContent.style.opacity = '';
            }, 20);
        }
    });
});

// ==========================================================================
// ⚡ PART 3: Fluid High-Glow Inertial Physics Spark Engine (Golden Intensity)
// ==========================================================================
const canvas = document.getElementById('spark-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let prevMouseX = 0;
let prevMouseY = 0;
let mouseVelocityX = 0;
let mouseVelocityY = 0;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class SparkParticle {
    constructor(x, y, vx, vy) {
        this.x = x;
        this.y = y;
        
        // Razor-sharp thin element scaling metrics
        this.size = Math.random() * 0.4 + 0.8; 
        
        // Pseudo-Force Inertia Vector calculations tracking mouse paths
        let lengthCheck = Math.hypot(vx, vy) || 1;
        let baseDirX = vx === 0 ? (Math.random() - 0.5) * 2 : -vx / lengthCheck;
        let baseDirY = vy === 0 ? (Math.random() - 0.5) * 2 : -vy / lengthCheck;
        
        this.speedX = (baseDirX * 3.5) + (Math.random() - 0.5) * 2.5;
        this.speedY = (baseDirY * 3.5) + (Math.random() - 0.5) * 2.5;
        
        // 📌 COLOR SHIFT: Changed from bright yellow to 80% Molten Gold (#ffd700) and 20% Neon Blue
        this.color = Math.random() > 0.2 ? '#ffd700' : '#58a6ff'; 
        this.alpha = 1.0; 
        this.decay = Math.random() * 0.04 + 0.03; 
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedX += (Math.random() - 0.5) * 0.3;
        this.speedY += (Math.random() - 0.5) * 0.3;
        this.alpha -= this.decay;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        
        // LAYER 1: Deep Radiant Outer Gold/Blue Glowing Aura Footprint
        ctx.strokeStyle = this.color;
        ctx.lineWidth = this.size * 3.8; 
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.speedX * 1.8, this.y - this.speedY * 1.8);
        ctx.stroke();
        
        // LAYER 2: Ultra-Bright High-Contrast Center Core Line (White Hot Laser Center)
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = this.size * 0.8; 
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.speedX * 1.8, this.y - this.speedY * 1.8);
        ctx.stroke();
        
        ctx.restore();
    }
}

window.addEventListener('mousemove', (e) => {
    if (prevMouseX !== 0 && prevMouseY !== 0) {
        mouseVelocityX = e.clientX - prevMouseX;
        mouseVelocityY = e.clientY - prevMouseY;
    }
    
    prevMouseX = e.clientX;
    prevMouseY = e.clientY;

    if (Math.abs(mouseVelocityX) > 1 || Math.abs(mouseVelocityY) > 1) {
        // 📌 INTENSITY INCREASE: Set a loop to spawn 2 gold sparks per movement tick for a richer trail density
        for (let i = 0; i < 2; i++) {
            particles.push(new SparkParticle(e.clientX, e.clientY, mouseVelocityX, mouseVelocityY));
        }
    }
});

window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
        particles.push(new SparkParticle(e.touches.clientX, e.touches.clientY, 1, 1));
    }
});

function animateSparks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].alpha <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }
    requestAnimationFrame(animateSparks);
}
animateSparks();

// ==========================================================================
// 🚪 PART 4: Visitor Check-In & Email Alert Logger
// ==========================================================================
const VISITOR_ALERT_ENDPOINT = "https://formspree.io/f/mqpbzkpo";

const visitorGate = document.getElementById("visitor-gate");
const checkinForm = document.getElementById("visitor-checkin-form");
const anonEnterBtn = document.getElementById("visitor-anon-btn");

function sendVisitorAlert(visitorName, visitorPurpose) {
    // Format exact IST date and time
    const visitTimeIST = new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "medium"
    });

    // Detect basic device info
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);
    const deviceType = isMobile ? "Mobile" : "Desktop/Laptop";

    const payload = {
        _subject: `👀 Portfolio Visit: ${visitorName} (${visitTimeIST})`,
        Visitor_Name: visitorName,
        Purpose_or_Note: visitorPurpose || "None provided",
        Visited_At_IST: visitTimeIST,
        Device: deviceType
    };

    // Send quietly in the background without delaying the user
    fetch(VISITOR_ALERT_ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(payload)
    }).catch(() => {
        // Silently ignore network/ad-blocker errors so portfolio always opens
    });
}

function unlockPortfolio(visitorName, visitorPurpose, isAnonymous = false) {
    sessionStorage.setItem("portfolio_checked_in", "true");
    sessionStorage.setItem("portfolio_visitor_name", visitorName);
    sessionStorage.setItem("portfolio_visitor_purpose", visitorPurpose || "");
    sessionStorage.setItem("portfolio_visitor_anon", isAnonymous ? "true" : "false");

    if (visitorGate) {
        visitorGate.classList.add("hidden");
    }
    sendVisitorAlert(visitorName, visitorPurpose);
    setupSmartContactForm(); // Immediately configure the Contact form for this visitor!
}


if (visitorGate && checkinForm && anonEnterBtn) {
    // If they already checked in during this browser tab session, skip the gate on refresh
    if (sessionStorage.getItem("portfolio_checked_in") === "true") {
        visitorGate.style.display = "none";
    }

    // Named entry
    checkinForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameVal = document.getElementById("visitor-name").value.trim();
        const purposeVal = document.getElementById("visitor-purpose").value.trim();
        unlockPortfolio(nameVal || "Unnamed Visitor", purposeVal);
    });

    // Anonymous entry (still captures any optional note they typed!)
    anonEnterBtn.addEventListener("click", () => {
        const purposeVal = document.getElementById("visitor-purpose").value.trim();
        unlockPortfolio("Anonymous Visitor", purposeVal, true);
    });

}

// ==========================================================================
// 💬 PART 5: Smart Direct & Anonymous Contact Form Controller
// ==========================================================================
function setupSmartContactForm() {
    const msgForm = document.getElementById("direct-message-form");
    const anonCheckbox = document.getElementById("msg-anon-checkbox");
    const identitySection = document.getElementById("msg-identity-section");
    const prefilledBadge = document.getElementById("prefilled-visitor-badge");
    const displayVisitorName = document.getElementById("display-visitor-name");
    const displayVisitorNote = document.getElementById("display-visitor-note");
    const manualNameGroup = document.getElementById("manual-name-group");
    const manualNameInput = document.getElementById("msg-sender-name");

    if (!msgForm || !anonCheckbox) return;

    const enteredAnon = sessionStorage.getItem("portfolio_visitor_anon") === "true";
    const savedName = sessionStorage.getItem("portfolio_visitor_name") || "";
    const savedPurpose = sessionStorage.getItem("portfolio_visitor_purpose") || "";

    function syncFormUI() {
        const sendAnon = anonCheckbox.checked;

        if (sendAnon) {
            // Completely remove identity badge, Your Name, and Contact box from screen
            identitySection.style.display = "none";
            manualNameInput.removeAttribute("required");
        } else {
            // Show identity section
            identitySection.style.display = "flex";
            if (!enteredAnon && savedName && savedName !== "Anonymous Visitor") {
                // Case 1: Entered with name at gate -> show badge, hide manual name input
                prefilledBadge.style.display = "flex";
                displayVisitorName.textContent = savedName;
                displayVisitorNote.textContent = savedPurpose ? `Note from check-in: "${savedPurpose}"` : "";
                manualNameGroup.style.display = "none";
                manualNameInput.removeAttribute("required");
            } else {
                // Case 2: Entered anonymously -> show manual name input, hide badge
                prefilledBadge.style.display = "none";
                manualNameGroup.style.display = "flex";
                manualNameInput.setAttribute("required", "true");
            }
        }
    }


    // Set initial state based on how they entered the site
    anonCheckbox.checked = enteredAnon;
    syncFormUI();

    // Update UI whenever they toggle the checkbox
    anonCheckbox.onchange = syncFormUI;

    // Handle Form Submission
    msgForm.onsubmit = async (e) => {
        e.preventDefault();
        const statusEl = document.getElementById("msg-form-status");
        const messageText = document.getElementById("msg-body").value.trim();
        const contactDetails = document.getElementById("msg-sender-contact").value.trim();
        const isAnonNow = anonCheckbox.checked;

        let finalSenderName = "Anonymous";
        let finalNote = "None";

        if (!isAnonNow) {
            if (!enteredAnon && savedName && savedName !== "Anonymous Visitor") {
                finalSenderName = savedName;
                finalNote = savedPurpose || "None";
            } else {
                finalSenderName = manualNameInput.value.trim() || "Unnamed Sender";
            }
        }

        const sentTimeIST = new Date().toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            dateStyle: "medium",
            timeStyle: "medium"
        });

        const payload = {
            _subject: `💌 Portfolio Message from ${finalSenderName}`,
            Sender_Name: finalSenderName,
            Anonymous_Message: isAnonNow ? "Yes" : "No",
            CheckIn_Note: finalNote,
            Contact_Info_Provided: isAnonNow ? "Hidden (Anonymous)" : (contactDetails || "Not provided"),
            Message: messageText,
            Sent_At_IST: sentTimeIST
        };

        statusEl.style.color = "#8b949e";
        statusEl.textContent = "Sending your message...";

        try {
            const response = await fetch(msgForm.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                statusEl.style.color = "#3fb950";
                statusEl.textContent = "✅ Message delivered directly to Param!";
                document.getElementById("msg-body").value = "";
                document.getElementById("msg-sender-contact").value = "";
                if (enteredAnon) manualNameInput.value = "";
            } else {
                statusEl.style.color = "#f85149";
                statusEl.textContent = "❌ Could not send message. Please try emailing directly.";
            }
        } catch (err) {
            statusEl.style.color = "#f85149";
            statusEl.textContent = "❌ Network error. Please check your connection.";
        }
    };
}

// Run on initial page load (handles page refreshes after check-in)
setupSmartContactForm();
