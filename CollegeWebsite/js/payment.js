// js/payment.js

document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.getElementById("fee-search-form");
    const billDetails = document.getElementById("bill-details-container");
    const checkoutContainer = document.getElementById("checkout-container");
    const receiptContainer = document.getElementById("receipt-container");
    const paySubmitBtn = document.getElementById("pay-submit-btn");
    
    // Mock students database
    const studentDb = {
        "SR2026101": { name: "Aditi Sen", program: "BCA (Computer Applications)", semester: "2nd Semester", feeAmount: 35000, email: "aditi.sen@gmail.com" },
        "SR2026102": { name: "Vihaan Malhotra", program: "MBA (Finance & Tech)", semester: "1st Semester", feeAmount: 55000, email: "vihaan.m@yahoo.com" },
        "SR2026103": { name: "Riya Sharma", program: "MCA (IT & Systems)", semester: "3rd Semester", feeAmount: 48000, email: "sharma.riya@gmail.com" }
    };
    
    let activeStudent = null;

    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const rollNum = document.getElementById("student-roll").value.trim().toUpperCase();
            
            if (studentDb[rollNum]) {
                activeStudent = studentDb[rollNum];
                activeStudent.roll = rollNum;
                
                // Show invoice card
                renderInvoice(activeStudent);
                billDetails.style.display = "block";
                checkoutContainer.style.display = "none";
                receiptContainer.style.display = "none";
                
                if (window.showToast) {
                    window.showToast("Student details loaded successfully!", "success");
                }
            } else {
                if (window.showToast) {
                    window.showToast("Enrollment number not found! Try SR2026101, SR2026102, or SR2026103", "error");
                }
            }
        });
    }

    function renderInvoice(student) {
        document.getElementById("inv-roll").innerText = student.roll;
        document.getElementById("inv-name").innerText = student.name;
        document.getElementById("inv-program").innerText = student.program;
        document.getElementById("inv-semester").innerText = student.semester;
        
        // Fee computation
        const baseFee = student.feeAmount;
        const libraryFee = 1500;
        const examFee = 2500;
        const totalFee = baseFee + libraryFee + examFee;
        
        document.getElementById("inv-base-fee").innerText = `₹${baseFee.toLocaleString()}`;
        document.getElementById("inv-library-fee").innerText = `₹${libraryFee.toLocaleString()}`;
        document.getElementById("inv-exam-fee").innerText = `₹${examFee.toLocaleString()}`;
        document.getElementById("inv-total").innerText = `₹${totalFee.toLocaleString()}`;
        
        // Store total fee in data attribute
        paySubmitBtn.setAttribute("data-amount", totalFee);
    }

    // Toggle Payment Options
    const methods = document.querySelectorAll(".payment-method");
    const methodPanels = document.querySelectorAll(".method-panel");
    
    methods.forEach(method => {
        method.addEventListener("click", () => {
            methods.forEach(m => m.classList.remove("active"));
            methodPanels.forEach(p => p.style.display = "none");
            
            method.classList.add("active");
            
            const targetId = method.getAttribute("data-target");
            const activePanel = document.getElementById(targetId);
            if (activePanel) {
                activePanel.style.display = "block";
            }
        });
    });

    // Proceed to Checkout button
    const proceedToPayBtn = document.getElementById("proceed-to-pay-btn");
    if (proceedToPayBtn) {
        proceedToPayBtn.addEventListener("click", () => {
            billDetails.style.display = "none";
            checkoutContainer.style.display = "block";
            checkoutContainer.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Checkout Submit
    const checkoutForm = document.getElementById("payment-gateway-form");
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Show dynamic modal/loading spinner
            paySubmitBtn.disabled = true;
            paySubmitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Processing Secure Payment...`;
            
            setTimeout(() => {
                paySubmitBtn.innerHTML = `<i class="fas fa-check-circle"></i> Transaction Successful!`;
                
                setTimeout(() => {
                    checkoutContainer.style.display = "none";
                    renderReceipt();
                    receiptContainer.style.display = "block";
                    receiptContainer.scrollIntoView({ behavior: 'smooth' });
                    
                    if (window.showToast) {
                        window.showToast("Payment Successful! Receipt generated.", "success");
                    }
                }, 1000);
                
            }, 2500);
        });
    }

    function renderReceipt() {
        const total = parseFloat(paySubmitBtn.getAttribute("data-amount"));
        const txnId = "TXN" + Math.floor(1000000000 + Math.random() * 9000000000);
        const date = new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });

        document.getElementById("rcpt-txn").innerText = txnId;
        document.getElementById("rcpt-date").innerText = date;
        document.getElementById("rcpt-roll").innerText = activeStudent.roll;
        document.getElementById("rcpt-name").innerText = activeStudent.name;
        document.getElementById("rcpt-program").innerText = activeStudent.program;
        document.getElementById("rcpt-semester").innerText = activeStudent.semester;
        document.getElementById("rcpt-total").innerText = `₹${total.toLocaleString()}`;
        document.getElementById("rcpt-status").innerText = "SUCCESS";
    }

    // Print Receipt Helper
    const printBtn = document.getElementById("print-receipt-btn");
    if (printBtn) {
        printBtn.addEventListener("click", () => {
            window.print();
        });
    }
});
