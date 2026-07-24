// js/results.js

document.addEventListener("DOMContentLoaded", () => {
    const resultsForm = document.getElementById("results-search-form");
    const marksheetWrapper = document.getElementById("marksheet-wrapper");
    const printBtn = document.getElementById("print-marksheet-btn");
    
    // Mock results database
    const resultsDb = {
        "SR2026-BCA-001": {
            name: "Aditi Sen",
            rollNum: "SR2026-BCA-001",
            program: "Bachelor of Computer Applications (BCA)",
            semester: "1st Semester",
            session: "2025-26",
            subjects: [
                { code: "BCA-101", name: "Computer Fundamentals & Office Tools", credits: 4, grade: "A+", points: 9 },
                { code: "BCA-102", name: "Programming in C Language", credits: 4, grade: "A", points: 8 },
                { code: "BCA-103", name: "Mathematical Foundations of IT", credits: 3, grade: "B+", points: 7 },
                { code: "BCA-104", name: "Business Communications", credits: 3, grade: "A+", points: 9 },
                { code: "BCA-105", name: "C Programming Lab", credits: 2, grade: "O", points: 10 }
            ],
            sgpa: "8.63",
            result: "PASS"
        },
        "SR2026-MBA-050": {
            name: "Vihaan Malhotra",
            rollNum: "SR2026-MBA-050",
            program: "Master of Business Administration (MBA)",
            semester: "1st Semester",
            session: "2025-26",
            subjects: [
                { code: "MBA-101", name: "Principles of Management", credits: 4, grade: "A+", points: 9 },
                { code: "MBA-102", name: "Managerial Economics", credits: 4, grade: "O", points: 10 },
                { code: "MBA-103", name: "Financial Accounting & Tech", credits: 4, grade: "A", points: 8 },
                { code: "MBA-104", name: "Organizational Behaviour", credits: 3, grade: "A+", points: 9 },
                { code: "MBA-105", name: "Quantitative Research Methods", credits: 3, grade: "B+", points: 7 }
            ],
            sgpa: "8.78",
            result: "PASS"
        },
        "SR2026-MCA-012": {
            name: "Riya Sharma",
            rollNum: "SR2026-MCA-012",
            program: "Master of Computer Applications (MCA)",
            semester: "2nd Semester",
            session: "2025-26",
            subjects: [
                { code: "MCA-201", name: "Data Structures using C++", credits: 4, grade: "A", points: 8 },
                { code: "MCA-202", name: "Operating Systems & Shell Scripting", credits: 4, grade: "A+", points: 9 },
                { code: "MCA-203", name: "Database Management Systems", credits: 4, grade: "O", points: 10 },
                { code: "MCA-204", name: "Software Engineering & Agile", credits: 3, grade: "A", points: 8 },
                { code: "MCA-205", name: "DBMS Lab", credits: 2, grade: "O", points: 10 }
            ],
            sgpa: "8.94",
            result: "PASS"
        }
    };

    if (resultsForm) {
        resultsForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const rollNum = document.getElementById("student-roll").value.trim().toUpperCase();
            
            if (resultsDb[rollNum]) {
                renderMarksheet(resultsDb[rollNum]);
                marksheetWrapper.style.display = "block";
                marksheetWrapper.scrollIntoView({ behavior: 'smooth' });
                
                if (window.showToast) {
                    window.showToast("Marksheet loaded successfully!", "success");
                }
            } else {
                if (window.showToast) {
                    window.showToast("Roll number not found! Try SR2026-BCA-001, SR2026-MBA-050, or SR2026-MCA-012", "error");
                }
            }
        });
    }

    function renderMarksheet(student) {
        document.getElementById("m-name").innerText = student.name;
        document.getElementById("m-roll").innerText = student.rollNum;
        document.getElementById("m-program").innerText = student.program;
        document.getElementById("m-semester").innerText = student.semester;
        document.getElementById("m-session").innerText = student.session;
        
        const tableBody = document.getElementById("m-table-body");
        if (tableBody) {
            tableBody.innerHTML = student.subjects.map(sub => {
                return `
                    <tr>
                        <td>${sub.code}</td>
                        <td>${sub.name}</td>
                        <td class="text-center">${sub.credits}</td>
                        <td class="text-center" style="font-weight: 700;">${sub.grade}</td>
                        <td class="text-center">${sub.points}</td>
                    </tr>
                `;
            }).join('');
        }
        
        document.getElementById("m-sgpa").innerText = student.sgpa;
        document.getElementById("m-result").innerText = student.result;
    }

    if (printBtn) {
        printBtn.addEventListener("click", () => {
            window.print();
        });
    }
});
