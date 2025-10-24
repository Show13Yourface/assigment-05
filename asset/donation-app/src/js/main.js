// main.js

document.addEventListener("DOMContentLoaded", function() {
    const donationButton = document.getElementById("donation-button");
    const historyButton = document.getElementById("history-button");
    const donationSection = document.getElementById("donation-section");
    const historySection = document.getElementById("history-section");
    const accountBalanceElement = document.getElementById("account-balance");
    let accountBalance = 100; // Example initial balance

    // Update account balance display
    function updateBalanceDisplay() {
        accountBalanceElement.textContent = `Balance: $${accountBalance.toFixed(2)}`;
    }

    // Toggle between donation and history sections
    donationButton.addEventListener("click", function() {
        donationSection.style.display = "block";
        historySection.style.display = "none";
        donationButton.classList.add("active");
        historyButton.classList.remove("active");
    });

    historyButton.addEventListener("click", function() {
        donationSection.style.display = "none";
        historySection.style.display = "block";
        historyButton.classList.add("active");
        donationButton.classList.remove("active");
    });

    // Initialize balance display
    updateBalanceDisplay();
});