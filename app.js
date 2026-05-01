function updateHistory(title) {
    let history = JSON.parse(localStorage.getItem('movieHistory')) || [];
    
    history = history.filter(item => item !== title);
    history.unshift(title);
    
   
    history = history.slice(0, 3);
    localStorage.setItem('movieHistory', JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    const historyDiv = document.getElementById('searchHistory');
    const history = JSON.parse(localStorage.getItem('movieHistory')) || [];
    
    historyDiv.innerHTML = history.map(item => 
        `<button class="history-btn" onclick="fetchMovieData('${item}')">${item}</button>`
    ).join('');
}


window.addEventListener('DOMContentLoaded', () => {
    renderHistory();

const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const movieDisplay = document.getElementById('movieDisplay');

const API_KEY = '82c91a09';

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        fetchMovieData(query);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) fetchMovieData(query);
    }
});

async function fetchMovieData(title) {
    const url = `https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${API_KEY}`;
    
    try {
        movieDisplay.innerHTML = '<div class="loader"></div>';
        
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "True") {
            renderMovie(data);
        
            localStorage.setItem('lastMovieSearch', title);
        } else {
            
            movieDisplay.innerHTML = `<p class="error-msg">Error: ${data.Error}</p>`;
        }
    } catch (error) {
        movieDisplay.innerHTML = `<p class="error-msg">Something went wrong. Please check your connection.</p>`;
        console.error("Fetch Error:", error);
    }
}

function renderMovie(movie) {
    
    movieDisplay.innerHTML = `
        <div class="movie-card">
            <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}" alt="${movie.Title} Poster">
            <div class="movie-info">
                <h2>${movie.Title} (${movie.Year})</h2>
                <p><strong>Genre:</strong> ${movie.Genre}</p>
                <p><strong>Director:</strong> ${movie.Director}</p>
                <p><strong>Plot:</strong> ${movie.Plot}</p>
                <p><strong>IMDb Rating:</strong> ⭐ ${movie.imdbRating}</p>
            </div>
        </div>
    `;
}


window.addEventListener('DOMContentLoaded', () => {
    const year = document.getElementById('yearInput').value;
    let url = `https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${API_KEY}`;
    if (year) {
        url += `&y=${year}`;
}
});
});