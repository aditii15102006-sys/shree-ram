// js/exam.js

document.addEventListener("DOMContentLoaded", () => {
    const startExamBtn = document.getElementById("start-exam-btn");
    const portalWarning = document.getElementById("exam-portal-warning");
    const examPortal = document.getElementById("exam-portal-hall");
    const examForm = document.getElementById("exam-form");
    const timerDisplay = document.getElementById("exam-timer");
    const scorecard = document.getElementById("exam-scorecard");
    
    let timerInterval = null;
    let timeRemaining = 300; // 5 minutes
    
    const examQuestions = [
        {
            q: "1. Which database management system component ensures the ACID properties?",
            options: [
                { id: "q1_a", val: "a", text: "Transaction Manager" },
                { id: "q1_b", val: "b", text: "Query Optimizer" },
                { id: "q1_c", val: "c", text: "Buffer Manager" },
                { id: "q1_d", val: "d", text: "Storage Engine" }
            ],
            correct: "a"
        },
        {
            q: "2. In computer networks, what is the main protocol used to send email messages?",
            options: [
                { id: "q2_a", val: "a", text: "HTTP" },
                { id: "q2_b", val: "b", text: "SMTP" },
                { id: "q2_c", val: "c", text: "FTP" },
                { id: "q2_d", val: "d", text: "SSH" }
            ],
            correct: "b"
        },
        {
            q: "3. Which of the following is NOT a core principle of OOP (Object-Oriented Programming)?",
            options: [
                { id: "q3_a", val: "a", text: "Polymorphism" },
                { id: "q3_b", val: "b", text: "Encapsulation" },
                { id: "q3_c", val: "c", text: "Inheritance" },
                { id: "q3_d", val: "d", text: "Compilation" }
            ],
            correct: "d"
        },
        {
            q: "4. What management principle implies that every employee should receive orders from only one superior?",
            options: [
                { id: "q4_a", val: "a", text: "Unity of Direction" },
                { id: "q4_b", val: "b", text: "Unity of Command" },
                { id: "q4_c", val: "c", text: "Division of Work" },
                { id: "q4_d", val: "d", text: "Scalar Chain" }
            ],
            correct: "b"
        },
        {
            q: "5. In JavaScript, which keyword is used to declare a variable that cannot be reassigned?",
            options: [
                { id: "q5_a", val: "a", text: "let" },
                { id: "q5_b", val: "b", text: "var" },
                { id: "q5_c", val: "c", text: "const" },
                { id: "q5_d", val: "d", text: "def" }
            ],
            correct: "c"
        }
    ];

    if (startExamBtn) {
        startExamBtn.addEventListener("click", () => {
            // Confirm start
            if (confirm("Do you want to start the mock examination? The 5-minute timer will begin immediately.")) {
                portalWarning.style.display = "none";
                examPortal.style.display = "block";
                scorecard.style.display = "none";
                
                renderExamQuestions();
                startExamTimer();
                
                if (window.showToast) {
                    window.showToast("Mock Examination Started! Timer active.", "warning");
                }
            }
        });
    }

    function renderExamQuestions() {
        const questionsWrap = document.getElementById("questions-wrap");
        if (!questionsWrap) return;
        
        questionsWrap.innerHTML = examQuestions.map((item, index) => {
            return `
                <div class="question-block" style="border-bottom: 1px solid var(--border-color); padding-bottom: 1.5rem; margin-bottom: 1.5rem;">
                    <h4 style="font-size: 1.1rem; margin-bottom: 1rem; color: var(--primary);">${item.q}</h4>
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        ${item.options.map(opt => `
                            <label class="option-label" for="${opt.id}">
                                <input type="radio" id="${opt.id}" name="q${index + 1}" value="${opt.val}" required>
                                <span>${opt.text}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    function startExamTimer() {
        timeRemaining = 300;
        updateTimerDisplay();
        
        timerInterval = setInterval(() => {
            timeRemaining--;
            updateTimerDisplay();
            
            if (timeRemaining <= 30) {
                timerDisplay.style.color = "var(--danger)";
                timerDisplay.style.animation = "pulse 1s infinite alternate";
            }
            
            if (timeRemaining <= 0) {
                clearInterval(timerInterval);
                submitExam(true); // Auto submit
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        if (!timerDisplay) return;
        const mins = Math.floor(timeRemaining / 60);
        const secs = timeRemaining % 60;
        timerDisplay.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    if (examForm) {
        examForm.addEventListener("submit", (e) => {
            e.preventDefault();
            clearInterval(timerInterval);
            submitExam(false);
        });
    }

    function submitExam(wasAutoSubmitted = false) {
        let score = 0;
        const answers = [];
        
        examQuestions.forEach((item, index) => {
            const selectedOpt = examForm.querySelector(`input[name="q${index + 1}"]:checked`);
            const answerVal = selectedOpt ? selectedOpt.value : null;
            answers.push(answerVal);
            
            if (answerVal === item.correct) {
                score++;
            }
        });
        
        examPortal.style.display = "none";
        scorecard.style.display = "block";
        scorecard.scrollIntoView({ behavior: 'smooth' });
        
        const percentage = (score / examQuestions.length) * 100;
        const isPass = percentage >= 40;
        
        document.getElementById("score-correct").innerText = `${score} / ${examQuestions.length}`;
        document.getElementById("score-percent").innerText = `${percentage}%`;
        document.getElementById("score-status").innerHTML = isPass 
            ? `<span class="badge badge-gold" style="background-color: var(--success); color: white; padding: 0.5rem 1rem;">PASS</span>` 
            : `<span class="badge" style="background-color: var(--danger); color: white; padding: 0.5rem 1rem;">FAIL</span>`;
            
        document.getElementById("score-remarks").innerText = wasAutoSubmitted 
            ? "Time expired! The system automatically saved and submitted your answers." 
            : "Successfully submitted. Your marksheet has been registered in the mock system database.";
            
        if (window.showToast) {
            window.showToast(`Exam Finished! You scored ${percentage}%`, isPass ? "success" : "error");
        }
    }
});
