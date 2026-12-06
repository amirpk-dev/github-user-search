const searchBox = document.querySelector('.search input');
const searchForm = document.querySelector('#search-form');

async function findUsername(username) {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
        return;
    }

    const data = await response.json();
}

function searchUsername() {
    const username = searchBox.value.trim();

    if (!username) {
        return;
    }

    findUsername(username);
}

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    searchUsername();
});