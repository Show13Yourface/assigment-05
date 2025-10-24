// donations.js

const accountBalance = 100; // Example initial balance
const donationCards = [
    { title: "Card 1", info: "Info about Card 1", currentAmount: 0 },
    { title: "Card 2", info: "Info about Card 2", currentAmount: 0 },
    { title: "Card 3", info: "Info about Card 3", currentAmount: 0 },
];

function updateBalance(amount) {
    accountBalance -= amount;
    document.getElementById("account-balance").innerText = `Balance: $${accountBalance}`;
}

function validateDonation(amount) {
    if (amount <= 0) {
        showAlert("Donation amount must be greater than zero.");
        return false;
    }
    if (amount > accountBalance) {
        showAlert("Insufficient balance for this donation.");
        return false;
    }
    if (isNaN(amount)) {
        showAlert("Please enter a valid number.");
        return false;
    }
    return true;
}

function showAlert(message) {
    const alertBox = document.getElementById("alert-box");
    alertBox.innerText = message;
    alertBox.style.display = "block";
    setTimeout(() => {
        alertBox.style.display = "none";
    }, 3000);
}

function donate(cardIndex) {
    const inputField = document.getElementById(`donation-input-${cardIndex}`);
    const donationAmount = parseFloat(inputField.value);
    
    if (validateDonation(donationAmount)) {
        donationCards[cardIndex].currentAmount += donationAmount;
        updateBalance(donationAmount);
        inputField.value = '';
        addToHistory(donationCards[cardIndex].title, donationAmount);
        updateDonationCard(cardIndex);
    }
}

function updateDonationCard(cardIndex) {
    const card = donationCards[cardIndex];
    document.getElementById(`current-amount-${cardIndex}`).innerText = `Current Amount: $${card.currentAmount}`;
}

function addToHistory(donationTitle, amount) {
    const historySection = document.getElementById("history-section");
    const date = new Date().toLocaleString();
    const historyEntry = document.createElement("div");
    historyEntry.innerText = `${date} - Donated $${amount} to ${donationTitle}`;
    historySection.appendChild(historyEntry);
}

document.querySelectorAll(".donate-button").forEach((button, index) => {
    button.addEventListener("click", () => donate(index));
});