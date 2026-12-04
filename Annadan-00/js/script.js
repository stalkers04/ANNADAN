const searchBox = document.querySelector('.search-box input');
const foodItems = document.querySelectorAll('.food-item');
const donationSection = document.querySelector('.donations-section');

// Show only the donations that match the search text.
const noResults = document.createElement('p');
noResults.className = 'empty-message';
noResults.textContent = 'No donations match your search.';
noResults.hidden = true;
donationSection.appendChild(noResults);

searchBox.addEventListener('input', function () {
    const searchText = searchBox.value.trim().toLowerCase();
    let visibleItems = 0;

    foodItems.forEach(function (item) {
        const matches = item.textContent.toLowerCase().includes(searchText);
        item.hidden = !matches;

        if (matches) {
            visibleItems++;
        }
    });

    noResults.hidden = visibleItems > 0;
});

// Mark a request as sent in this demo page.
foodItems.forEach(function (item) {
    const requestButton = item.querySelector('button');

    requestButton.addEventListener('click', function () {
        requestButton.textContent = 'Request Sent';
        requestButton.disabled = true;
        requestButton.setAttribute('aria-label', 'Request sent');
    });
});

// The Find Food button takes the user to the donation list.
document.querySelector('.secondary-btn').addEventListener('click', function () {
    donationSection.scrollIntoView({ behavior: 'smooth' });
});

// View All clears the search so every donation is visible again.
document.querySelector('.section-heading a').addEventListener('click', function (event) {
    event.preventDefault();
    searchBox.value = '';
    searchBox.dispatchEvent(new Event('input'));
});
