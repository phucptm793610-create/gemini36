// --- 1. Setup your images ---

// Put all your comic page file paths into an array
const comicPages = [
    'images/p1.png',
    'images/p2.png',
    'images/p3.png',
    'images/p4.png',
    'images/p5.png',
    'images/p6.png',
    'images/p7.png',
    'images/p8.png',
    'images/p9.png',
    'images/p10.png',
    'images/p11.png',
    'images/p12.png',
    'images/p13.png',
    'images/p14.png',
    'images/p15.png',
    'images/p16.png',
    'images/p17.png',
    'images/p18.png'
];

// Keep track of the current page number (array index)
let currentPage = 0; // 0 is the first item in the array

// --- 2. Get your HTML elements ---

// Get the image element
const comicImage = document.getElementById('comic-page');

// Get the button elements
const firstBtn = document.getElementById('first-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const lastBtn = document.getElementById('last-btn');

// --- 3. Create functions to change the page ---

// Function to update the image source based on currentPage index
function updateImage() {
    comicImage.src = comicPages[currentPage];
}

// --- 4. Add click listeners to your buttons ---

// Go to the NEXT page
nextBtn.addEventListener('click', () => {
    // Only go next if we are NOT on the last page
    if (currentPage < comicPages.length - 1) {
        currentPage++; // Move to the next index
        updateImage(); // Update the image
    }
});

// Go to the PREVIOUS page
prevBtn.addEventListener('click', () => {
    // Only go previous if we are NOT on the first page
    if (currentPage > 0) {
        currentPage--; // Move to the previous index
        updateImage(); // Update the image
    }
});

// Go to the FIRST page
firstBtn.addEventListener('click', () => {
    currentPage = 0; // Set index to 0
    updateImage(); // Update the image
});

// Go to the LAST page
lastBtn.addEventListener('click', () => {
    currentPage = comicPages.length - 1; // Set index to the last one
    updateImage(); // Update the image
});

// --- 5. Add keyboard navigation ---

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
        nextBtn.click();
    } else if (event.key === 'ArrowLeft') {
        prevBtn.click();
    } else if (event.key === 'Home') {
        firstBtn.click();
    } else if (event.key === 'End') {
        lastBtn.click();
    }
});
