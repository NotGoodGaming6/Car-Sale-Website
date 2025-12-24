document.addEventListener('DOMContentLoaded', () => {
    const signInTab = document.getElementById('sign-in-tab');
    const registerTab = document.getElementById('register-tab');
    const signInContent = document.getElementById('sign-in-content');
    const registerContent = document.getElementById('register-content');
    
    const switchTab = (activeTab, inactiveTab, activeContent, inactiveContent) => {
        activeTab.classList.add('is-active');
        inactiveTab.classList.remove('is-active');
        
        activeContent.classList.add('is-active');
        inactiveContent.classList.remove('is-active');
    };

    signInTab.addEventListener('click', () => {
        switchTab(signInTab, registerTab, signInContent, registerContent);
    });

    registerTab.addEventListener('click', () => {
        switchTab(registerTab, signInTab, registerContent, signInContent);
    });
});

document.getElementById('calculate-btn').addEventListener('click', function() {
 const price = parseFloat(document.getElementById('price').value);
 const interestRate = parseFloat(document.getElementById('interest-rate').value) / 100 / 12;
 const loanTerm = parseFloat(document.getElementById('loan-term').value) * 12;
 const downPayment = parseFloat(document.getElementById('down-payment').value);
 const loanAmount = price - downPayment;
 const monthlyPayment = (loanAmount * interestRate) / (1 - Math.pow(1 + interestRate, -loanTerm));
 const totalPayment = monthlyPayment * loanTerm;
 const totalInterest = totalPayment - loanAmount;
 document.getElementById('monthly-payment').textContent = `$${monthlyPayment.toFixed(2)}`;
 document.getElementById('total-interest').textContent = `$${totalInterest.toFixed(2)}`;
 document.getElementById('total-payment').textContent = `$${totalPayment.toFixed(2)}`;
});

