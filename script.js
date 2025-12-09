const API_URL = 'http://localhost:3000/movies';
const movieListDiv = document.getElementById('movie-list');
const searchInput = document.getElementById('search-input');
const form = document.getElementById('add-movie-form');
let allMovies = [];

// Render movies to HTML
function renderMovies(moviesToDisplay) {
    movieListDiv.innerHTML = '';
    if (moviesToDisplay.length === 0) {
        movieListDiv.innerHTML = '<p>No movies found matching your criteria.</p>';
        return;
    }

    moviesToDisplay.forEach(movie => {
        const movieElement = document.createElement('div');
        movieElement.classList.add('movie-item');

        // Movie info
        const movieInfo = document.createElement('p');
        movieInfo.innerHTML = `<strong>${movie.title}</strong> (${movie.year}) - ${movie.genre}`;
        movieElement.appendChild(movieInfo);

        // Edit button
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.style.backgroundColor = '#2196F3';
        editBtn.style.color = 'white';
        editBtn.addEventListener('click', () => {
            editMoviePrompt(movie.id, movie.title, movie.year, movie.genre);
        });

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.style.backgroundColor = '#f44336';
        deleteBtn.style.color = 'white';
        deleteBtn.addEventListener('click', () => {
            deleteMovie(movie.id);
        });

        // Add buttons to movie element
        movieElement.appendChild(editBtn);
        movieElement.appendChild(deleteBtn);

        // Add movie element to list
        movieListDiv.appendChild(movieElement);
    });
}


// Fetch all movies
function fetchMovies() {
    fetch(API_URL)
        .then(response => response.json())
        .then(movies => {
            allMovies = movies;
            renderMovies(allMovies);
        })
        .catch(error => console.error('Error fetching movies:', error));
}

fetchMovies(); // Initial load

// Search movies
searchInput.addEventListener('input', function () {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredMovies = allMovies.filter(movie => {
        return movie.title.toLowerCase().includes(searchTerm) ||
               movie.genre.toLowerCase().includes(searchTerm);
    });
    renderMovies(filteredMovies);
});

// Add new movie
form.addEventListener('submit', function (event) {
    event.preventDefault();
    const newMovie = {
        title: document.getElementById('title').value,
        genre: document.getElementById('genre').value,
        year: parseInt(document.getElementById('year').value)
    };
    fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMovie),
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to add movie');
        return response.json();
    })
    .then(() => {
        this.reset();
        fetchMovies();
    })
    .catch(error => console.error('Error adding movie:', error));
});

// Edit movie
function editMoviePrompt(id, currentTitle, currentYear, currentGenre) {
    const newTitle = prompt('Enter new Title:', currentTitle);
    const newYearStr = prompt('Enter new Year:', currentYear);
    const newGenre = prompt('Enter new Genre:', currentGenre);
    if (newTitle && newYearStr && newGenre) {
        const updatedMovie = {
            id: id,
            title: newTitle,
            year: parseInt(newYearStr),
            genre: newGenre
        };
        updateMovie(id, updatedMovie);
    }
}

// Update movie (PUT)
function updateMovie(movieId, updatedMovieData) {
    fetch(`${API_URL}/${movieId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedMovieData),
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to update movie');
        return response.json();
    })
    .then(() => fetchMovies())
    .catch(error => console.error('Error updating movie:', error));
}

// Delete movie
function deleteMovie(movieId) {
    fetch(`${API_URL}/${movieId}`, { method: 'DELETE' })
    .then(response => {
        if (!response.ok) throw new Error('Failed to delete movie');
        fetchMovies();
    })
    .catch(error => console.error('Error deleting movie:', error));
}
