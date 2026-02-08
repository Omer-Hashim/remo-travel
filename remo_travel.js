let travelData = null; 

const searchInput = document.querySelector('.navbar .search-sec input');
const searchBtn = document.querySelector('.search-b');
const clearBtn = document.querySelector('.clear-b');
const recList = document.querySelector('.rec-list');
const timeDisplay = document.getElementById('current-time');

const recContainer = document.querySelector('.recommend-container');
const closeBtn = document.querySelector('.close');

// To Fetch our data from json file
fetch('remo_travel.json')
    .then(response => response.json())
    .then(data => {
        travelData = data; 
        resetToDefault(); 
    }).catch(error => console.error('Error loading JSON:', error));



// Function to render items
function renderRecommendations(items) {
    if (!recList) return;
    recList.innerHTML = ''; 

    if (!items || items.length === 0) {
        recList.innerHTML = '<p style="text-align:center; padding:20px; color:#666;">No results found.</p>';
        return;
    }

    items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('rec-item');
        itemDiv.innerHTML = `
            <img src="${item.imageUrl}" class="rec-img" alt="${item.name}">
            <div class="rec-info">
                <h4 class="rec-title">${item.name}</h4>
                <p class="rec-desc">${item.description}</p>
            </div>
            <button class="visit-btn">Visit</button>
        `;
        recList.appendChild(itemDiv);
    });
}



// function for our search logic
function performSearch() {
    if (!travelData) return; 

    const query = searchInput.value.toLowerCase().trim();

    recContainer.style.display = 'block';

    if (query === '') {
        resetToDefault();
        return;
    }

    if (query === 'temples' || query === 'temple') {
        renderRecommendations(travelData.temples);
        return;
    }
    if (query === 'beaches' || query === 'beach') {
        renderRecommendations(travelData.beaches);
        return;
    }

    const foundCountry = travelData.countries.find(country => 
        country.name.toLowerCase() === query
    );

    if (foundCountry) {
        renderRecommendations(foundCountry.cities);
    } else {
        let foundSpecific = [];
        travelData.countries.forEach(country => {
            const city = country.cities.find(c => c.name.toLowerCase().includes(query));
            if (city) foundSpecific.push(city);
        });

        if (foundSpecific.length > 0) {
            renderRecommendations(foundSpecific);
        } else {
            recList.innerHTML = `<p style="text-align:center; padding:20px; color:#666;">No results for "${searchInput.value}".</p>`;
        }
    }
}

// function to reset our recommandation container after closing it
function resetToDefault() {
    if (!travelData) return;
    searchInput.value = ''; 
    recContainer.style.display = 'block';
    
    const australia = travelData.countries.find(c => c.name === 'Australia');
    if (australia) {
        renderRecommendations(australia.cities);
    }
}

// function to set the time
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    if (timeDisplay) timeDisplay.textContent = timeString;
}


// It close the recommandation container
closeBtn.addEventListener('click', () => {
    recContainer.style.display = 'none';
});

searchBtn.addEventListener('click', performSearch);
clearBtn.addEventListener('click', resetToDefault);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});

// to update our time
setInterval(updateTime, 1000); 
updateTime();