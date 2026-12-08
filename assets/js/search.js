// Define Elements on the page
const searchInput = document.getElementById('search-input');
const cards = document.querySelectorAll('.recipe-card');
const guideCard = document.getElementById('instant-pot-guide-card');
const recipesSectionHeader = document.getElementById('recipes-section-header');
const noResults = document.getElementById('no-results');
const resultsHeader = document.getElementById('results-header');
const resultsCount = document.getElementById('results-count');
const totalCountDisplay = document.getElementById('total-count');

// Updates counts and visibility
const updateUI = (term = '') => {
    let visibleCount = 0;
    const trimmedTerm = term.trim();
    const lowerTerm = trimmedTerm.toLowerCase();

    cards.forEach(card => {
        const title = (card.getAttribute('data-title') || "").toLowerCase();

        if (title.includes(lowerTerm)) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    // Filter the kitchen reference guide banner on relevant search terms
    let guideMatches = false;
    if (guideCard) {
        const keywords = (guideCard.getAttribute('data-keywords') || "").toLowerCase();
        const tokens = lowerTerm ? lowerTerm.split(/\s+/) : [];
        guideMatches = tokens.length === 0 || tokens.every(token => keywords.includes(token));
        guideCard.classList.toggle('hidden', !guideMatches);
    }

    // Update Headers & Counters
    resultsCount.textContent = `${visibleCount} Found`;
    resultsHeader.textContent = trimmedTerm === '' ? "All Recipes" : `Search Results for "${trimmedTerm}"`;

    // Hide the empty recipes section header if only the Instant Pot Guide matched
    if (recipesSectionHeader) {
        const hideRecipesHeader = trimmedTerm !== '' && visibleCount === 0 && guideMatches;
        recipesSectionHeader.classList.toggle('hidden', hideRecipesHeader);
    }

    // Update Navbar total only when the search is empty (initial load/reset)
    if (trimmedTerm === '' && totalCountDisplay) {
        totalCountDisplay.textContent = visibleCount;
    }

    // Toggle Empty State
    if (visibleCount === 0 && !(trimmedTerm !== '' && guideMatches)) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
    }
};

// 3. Event Listeners
searchInput?.addEventListener('input', (e) => {
    updateUI(e.target.value);
});

// Count the actual cards in the HTML as soon as the script runs.
updateUI();

// 4. Global Image Fallback
document.addEventListener('error', (e) => {
    if (e.target.tagName.toLowerCase() === 'img') {
        const img = e.target;
        img.style.display = 'none';
        // Shows the placeholder SVG (next sibling) if the image fails
        if (img.nextElementSibling) {
            img.nextElementSibling.style.display = 'flex';
        }
    }
}, true);