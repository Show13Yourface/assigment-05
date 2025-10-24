// history.js
let historyList = [];

function addTransactionToHistory(donationName, donationAmount) {
    const dateTime = new Date().toLocaleString();
    const transaction = {
        dateTime: dateTime,
        amount: donationAmount,
        name: donationName
    };
    historyList.push(transaction);
    displayHistory();
}

function displayHistory() {
    const historySection = document.getElementById('history-section');
    historySection.innerHTML = ''; // Clear previous history
    historyList.forEach(transaction => {
        const transactionElement = document.createElement('div');
        transactionElement.classList.add('transaction');
        transactionElement.innerText = `${transaction.dateTime} - Donated ${transaction.amount} to ${transaction.name}`;
        historySection.appendChild(transactionElement);
    });
}

function clearHistory() {
    historyList = [];
    displayHistory();
}

// Export functions for use in other modules
export { addTransactionToHistory, displayHistory, clearHistory };