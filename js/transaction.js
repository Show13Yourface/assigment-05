// donation history button
document.getElementById('donation-history').addEventListener('click', function() {
    const userId = localStorage.getItem('userId');
    if (userId) {
        window.location.href = `/history.html?userId=${userId}`;
    } else {
        alert('User not logged in.');
    }
    
});
