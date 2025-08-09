
// Handle search input
document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        const query = this.value.trim();
        if (query) {
            alert('You searched for: ' + query);
        }
    }
});
