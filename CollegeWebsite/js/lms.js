// js/lms.js

document.addEventListener("DOMContentLoaded", () => {
    // 1. Sidebar menu tab navigation
    initLmsSidebar();
    
    // 2. Video Lecture Player
    initVideoPlayer();
    
    // 3. Quiz Module
    initLmsQuiz();

    // 4. Live Chat Simulation
    initChatSimulator();
});

function initLmsSidebar() {
    const menuLinks = document.querySelectorAll(".lms-menu-link");
    const lmsPanels = document.querySelectorAll(".lms-panel");
    
    menuLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href").substring(1);
            
            menuLinks.forEach(l => l.classList.remove("active"));
            lmsPanels.forEach(p => p.classList.remove("active"));
            
            link.classList.add("active");
            
            const activePanel = document.getElementById(targetId);
            if (activePanel) {
                activePanel.classList.add("active");
            }
        });
    });
}

function initVideoPlayer() {
    const playlistItems = document.querySelectorAll(".playlist-item");
    const playerTitle = document.getElementById("player-title");
    const playerDescription = document.getElementById("player-desc");
    const videoPlaceholder = document.querySelector(".video-mock-inner");
    
    playlistItems.forEach(item => {
        item.addEventListener("click", () => {
            playlistItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            
            const title = item.getAttribute("data-title");
            const desc = item.getAttribute("data-desc");
            const number = item.getAttribute("data-lesson");
            
            if (playerTitle) playerTitle.innerText = `Lesson ${number}: ${title}`;
            if (playerDescription) playerDescription.innerText = desc;
            
            // Visual feedback of loading
            if (videoPlaceholder) {
                videoPlaceholder.innerHTML = `
                    <div class="flex-center" style="flex-direction: column; color: var(--white); height: 100%;">
                        <i class="fas fa-spinner fa-spin" style="font-size: 3rem; color: var(--accent); margin-bottom: 1rem;"></i>
                        <h4>Streaming: Lesson ${number}...</h4>
                        <p style="font-size: 0.85rem; opacity: 0.7; margin-top: 0.5rem;">Connecting to high-speed CDN servers</p>
                    </div>
                `;
                
                setTimeout(() => {
                    videoPlaceholder.innerHTML = `
                        <div class="flex-center" style="flex-direction: column; color: var(--white); height: 100%; text-align: center; padding: 2rem;">
                            <i class="fas fa-play-circle" style="font-size: 4.5rem; color: var(--accent); cursor: pointer; transition: 0.2s;" onclick="this.className='fas fa-spinner fa-spin'"></i>
                            <h3 style="margin-top: 1rem;">${title}</h3>
                            <p style="font-size: 0.9rem; opacity: 0.8; max-width: 500px; margin-top: 0.5rem;">Click to resume online stream for Shree Ram IT Program</p>
                        </div>
                    `;
                }, 1000);
            }
        });
    });
}

function initLmsQuiz() {
    const quizForm = document.getElementById("lms-quiz-form");
    if (!quizForm) return;
    
    quizForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let score = 0;
        const total = 3;
        
        // Correct answers: Q1 = a (JavaScript), Q2 = b (Cascading Style Sheets), Q3 = c (HTML)
        const q1 = quizForm.elements["q1"].value;
        const q2 = quizForm.elements["q2"].value;
        const q3 = quizForm.elements["q3"].value;
        
        if (q1 === "a") score++;
        if (q2 === "b") score++;
        if (q3 === "c") score++;
        
        const quizResult = document.getElementById("quiz-result");
        if (quizResult) {
            quizResult.style.display = "block";
            quizResult.innerHTML = `
                <div class="alert-bar" style="border-radius: var(--border-radius-sm); background-color: var(--accent-light); border: 1px solid var(--accent); margin-top: 1.5rem; text-align: left; padding: 1.5rem;">
                    <h4 style="color: var(--accent-dark); margin-bottom: 0.5rem;"><i class="fas fa-poll"></i> Quiz Submission Report</h4>
                    <p style="color: var(--primary); font-weight: 600; font-size: 1.1rem; margin-bottom: 0.5rem;">Your Score: ${score} / ${total} (${Math.round((score/total)*100)}%)</p>
                    <p style="font-size: 0.85rem; font-weight: 400; color: var(--text-dark);">
                        ${score === total ? 'Excellent! Perfect score. You are ready to move on to the next module.' : 'Review lessons 1.2 and 1.3, then attempt this quiz again.'}
                    </p>
                </div>
            `;
            quizResult.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Trigger alert toast
        if (window.showToast) {
            window.showToast(`Quiz Submitted! You scored ${score}/${total}`, score >= 2 ? "success" : "warning");
        }
    });
}

function initChatSimulator() {
    const chatContainer = document.getElementById("chat-messages");
    if (!chatContainer) return;
    
    const messages = [
        { user: "Amit Sharma", text: "Is the deadline for Assignment 1 extended?", time: "11:00 AM" },
        { user: "Prof. R. K. Gupta", text: "Yes, you have until Friday night to upload the PDF in the dashboard.", time: "11:02 AM" },
        { user: "Priya Patel", text: "Is the tomorrow's morning lecture live or recorded?", time: "11:05 AM" },
        { user: "System Bot", text: "Join live at 10:00 AM using the 'Live Classes' tab on the sidebar.", time: "11:06 AM" },
        { user: "Rahul Verma", text: "Thank you Prof. Gupta! The extra time really helps.", time: "11:10 AM" }
    ];
    
    let delay = 2000;
    messages.forEach((msg) => {
        setTimeout(() => {
            const msgEl = document.createElement("div");
            msgEl.className = "chat-msg";
            Object.assign(msgEl.style, {
                marginBottom: '1rem',
                borderBottom: '1px solid #f1f5f9',
                paddingBottom: '0.5rem'
            });
            msgEl.innerHTML = `
                <div class="flex-between" style="font-size: 0.78rem; margin-bottom: 0.2rem;">
                    <strong style="color: var(--primary);">${msg.user}</strong>
                    <span style="color: var(--text-muted);">${msg.time}</span>
                </div>
                <p style="font-size: 0.85rem; color: var(--text-dark);">${msg.text}</p>
            `;
            chatContainer.appendChild(msgEl);
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }, delay);
        delay += 3000;
    });
    
    // Support sending messages
    const chatForm = document.getElementById("chat-send-form");
    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const input = chatForm.querySelector("input");
            const val = input.value.trim();
            if (!val) return;
            
            const msgEl = document.createElement("div");
            msgEl.className = "chat-msg";
            Object.assign(msgEl.style, {
                marginBottom: '1rem',
                borderBottom: '1px solid #f1f5f9',
                paddingBottom: '0.5rem',
                backgroundColor: 'rgba(212, 175, 55, 0.05)',
                padding: '0.5rem',
                borderRadius: '4px'
            });
            msgEl.innerHTML = `
                <div class="flex-between" style="font-size: 0.78rem; margin-bottom: 0.2rem;">
                    <strong style="color: var(--accent-dark);">You (Student)</strong>
                    <span style="color: var(--text-muted);">Just Now</span>
                </div>
                <p style="font-size: 0.85rem; color: var(--text-dark);">${val}</p>
            `;
            chatContainer.appendChild(msgEl);
            chatContainer.scrollTop = chatContainer.scrollHeight;
            input.value = "";
            
            // Bot automatic response
            setTimeout(() => {
                const botEl = document.createElement("div");
                botEl.className = "chat-msg";
                Object.assign(botEl.style, {
                    marginBottom: '1rem',
                    borderBottom: '1px solid #f1f5f9',
                    paddingBottom: '0.5rem'
                });
                botEl.innerHTML = `
                    <div class="flex-between" style="font-size: 0.78rem; margin-bottom: 0.2rem;">
                        <strong style="color: var(--primary);">Academic Assistant Bot</strong>
                        <span style="color: var(--text-muted);">Just Now</span>
                    </div>
                    <p style="font-size: 0.85rem; color: var(--text-dark);">Thanks for your message. Your tutor will respond to your query shortly.</p>
                `;
                chatContainer.appendChild(botEl);
                chatContainer.scrollTop = chatContainer.scrollHeight;
            }, 1500);
        });
    }
}
