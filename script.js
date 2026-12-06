// Grab DOM elements from HTML
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsGrid = document.getElementById('resultsGrid');
const statusMessage = document.getElementById('statusMessage');


searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        fetchTreflePlants(query);
    }
});


searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
            fetchTreflePlants(query);
        }
    }
});

// Async function using fetch() to talk to Trefle API
async function fetchTreflePlants(plantName) {
    const API_TOKEN = 'usr-nw6vJT4vzdnzDbBBHjk0bDBLTlRsllimV0hyBa2zp18'; // Replace with your Trefle token
    const encodedQuery = encodeURIComponent(plantName);
    const endpoint = `https://trefle.io/api/v1/plants/search?token=${API_TOKEN}&q=${encodedQuery}`;

   
    statusMessage.textContent = "Searching botanical records...";
    statusMessage.classList.remove('hidden');
    resultsGrid.innerHTML = ''; // Clear previous results

    try {
        const response = await fetch(endpoint);
        
        if (!response.ok) {
            throw new Error(`Server returned status: ${response.status}`);
        }

        const dataPayload = await response.json();
        const plants = dataPayload.data || [];

        statusMessage.classList.add('hidden');

        if (plants.length === 0) {
            resultsGrid.innerHTML = `<p class="no-results">No plants found matching "${plantName}". Try another common name!</p>`;
            return;
        }

     
        plants.forEach(plant => {
            const card = document.createElement('div');
            card.classList.add('plant-research-card');

     
            const imageSrc = plant.image_url ? plant.image_url : 'placeholder.jpg';
            const commonName = plant.common_name || "Unknown Common Name";
            const scientificName = plant.scientific_name || "Scientific name unavailable";
            const familyName = plant.family || "N/A";

            card.innerHTML = `
                <img src="${imageSrc}" alt="${commonName}" class="plant-card-img" />
                <div class="plant-card-body">
                    <h3 class="common-name">${commonName}</h3>
                    <p class="scientific-name">${scientificName}</p>
                    <p class="taxonomy">Family: ${familyName}</p>
                </div>
            `;

            resultsGrid.appendChild(card);
        });

    } catch (error) {
        console.error("Fetch error:", error);
        statusMessage.textContent = "Failed to connect to Trefle. Check your API key or network.";
    }
}
