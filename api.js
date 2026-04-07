const url = "https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/master/PeriodicTableJSON.json";
const input = document.getElementById('elementSearch');
const container = document.querySelector('.container');

async function loadTable() {
    const searchTerm = input.value.trim().toLowerCase(); 
    
    if (!searchTerm) return;

    try {
        const response = await fetch(url);
        const data = await response.json();
        const elements = data.elements;
        
        const ele = elements.find(el => el.name.toLowerCase() === searchTerm);

        if (ele) { 
            const infoDiv = document.createElement('div')
            infoDiv.classList.add('info')

            infoDiv.innerHTML = `<div class="info-header">
                <h1>${ele.name} <span>(${ele.symbol})</span></h1>
                <p class="category">${ele.category}</p>
            </div>

            <div class="info-content">
                <div class="info-text">
                    <p><strong>Summary:</strong> ${ele.summary}</p>
                    <p><strong>Appearance:</strong> ${ele.appearance || 'N/A'}</p>

                    <table class="info-table">
                        <tr>
                            <td>Atomic Number:</td>
                            <td>${ele.number}</td>
                        </tr>
                        <tr>
                            <td>Atomic Mass:</td>
                            <td>${ele.atomic_mass} u</td>
                        </tr>
                        <tr>
                            <td>Phase:</td>
                            <td>${ele.phase}</td>
                        </tr>
                        <tr>
                            <td>Boil Point:</td>
                            <td>${ele.boil ? ele.boil + ' K' : 'N/A'}</td>
                        </tr>
                        <tr>
                            <td>Melt Point:</td>
                            <td>${ele.melt ? ele.melt + ' K' : 'N/A'}</td>
                        </tr>
                    </table>
                </div>

                ${ele.image.url ? `
                <div class="info-image">
                    <img src="${ele.image.url}" alt="${ele.name}">
                    <small>Source: ${ele.image.title}</small>
                </div>
                ` : ''}
            </div>

            <a href="${ele.source}" target="_blank" class="wiki-link">Read more on Wikipedia</a>`

            container.appendChild(infoDiv)

            infoDiv.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        } else {
            console.log("Element not found! Try 'Gold' or 'Oxygen'");
        }
    } catch (error) {
        console.error("Failed to fetch element data:", error);
    }
}

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        loadTable(); 
    }
});