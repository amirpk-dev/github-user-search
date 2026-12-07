const searchBox = document.querySelector('.search input');
const searchForm = document.querySelector('#search-form');

const errorContainer = document.querySelector('.error');
const profileContainer = document.querySelector('.profile');
const introContainer = document.querySelector('.intro');

const avatarElement = document.querySelector('.avatar');
const nameElement = document.querySelector('.name');
const usernameElement = document.querySelector('.username');
const joinedElement = document.querySelector('.joined');
const bioElement = document.querySelector('.bio');

const reposElement = document.querySelector('.repo');
const followersElement = document.querySelector('.followers');
const followingElement = document.querySelector('.following');

const locationElement = document.querySelector('.location');
const companyElement = document.querySelector('.company');
const blogElement = document.querySelector('.blog');
const twitterElement = document.querySelector('.twitter');

async function findUsername(username) {
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);

        if (!response.ok) {
            profileContainer.style.display = 'none';
            introContainer.style.display = 'block';
            errorContainer.style.display = 'block';
            return;
        }

        const data = await response.json();

        const date = new Date(data.created_at);
        const formattedDate = date.toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric'
        });

        avatarElement.src = data.avatar_url;
        nameElement.textContent = data.name || data.login;
        usernameElement.textContent = data.login;
        usernameElement.href = data.html_url;
        joinedElement.textContent = formattedDate;
        bioElement.textContent = data.bio

        reposElement.textContent = data.public_repos;
        followersElement.textContent = data.followers;
        followingElement.textContent = data.following;

        locationElement.textContent = data.location || 'Not specified.';
        companyElement.textContent = data.company || 'Not specified.';

        blogElement.parentElement.parentElement.style.display = data.blog ? 'block' : 'none';
        blogElement.textContent = data.blog;
        blogElement.href = data.blog;

        twitterElement.parentElement.parentElement.style.display = data.twitter_username ? 'block' : 'none';
        twitterElement.textContent = data.twitter_username;
        twitterElement.href = data.twitter_username;

        errorContainer.style.display = 'none';
        introContainer.style.display = 'none';
        profileContainer.style.display = 'block';
    } catch (error) {
        console.error(error);
        alert('Something went wrong!');
    }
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