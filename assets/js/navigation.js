// Universal navigation function for all pages
function goToPage(page) {
    // Handle relative paths based on current location
    if (window.location.pathname.includes('/pages/')) {
        // We're in a page subfolder
        if (page === 'welcome.html' || page === 'memory-lane.html' || 
            page === 'love-garden.html' || page === 'birthday-main.html' || 
            page === 'surprise-box.html' || page === 'finale.html') {
            // If it's a page file without path, add current folder
            window.location.href = page;
        } else if (page === 'index.html' || page === '../index.html') {
            // Go back to main index
            window.location.href = '../index.html';
        } else {
            // Use the path as provided
            window.location.href = page;
        }
    } else {
        // We're in the root folder
        if (page.startsWith('pages/')) {
            // Already has correct path
            window.location.href = page;
        } else if (page === 'index.html') {
            // Stay in root
            window.location.href = 'index.html';
        } else {
            // Add pages/ prefix for other files
            window.location.href = 'pages/' + page;
        }
    }
}

// Navigation functions for each page type
function goToWelcome() {
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = 'welcome.html';
    } else {
        window.location.href = 'pages/welcome.html';
    }
}

function goToMemoryLane() {
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = 'memory-lane.html';
    } else {
        window.location.href = 'pages/memory-lane.html';
    }
}

function goToLoveGarden() {
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = 'love-garden.html';
    } else {
        window.location.href = 'pages/love-garden.html';
    }
}

function goToBirthdayMain() {
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = 'birthday-main.html';
    } else {
        window.location.href = 'pages/birthday-main.html';
    }
}

function goToSurpriseBox() {
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = 'surprise-box.html';
    } else {
        window.location.href = 'pages/surprise-box.html';
    }
}

function goToFinale() {
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = 'finale.html';
    } else {
        window.location.href = 'pages/finale.html';
    }
}

function goToHome() {
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = '../index.html';
    } else {
        window.location.href = 'index.html';
    }
}
