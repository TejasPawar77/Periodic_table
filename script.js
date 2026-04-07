const searchBtn = document.getElementById('search'); 
const searchBar = document.querySelector('.search-container'); 
const crossIcon = document.querySelector('.cross-icon');

searchBtn.addEventListener('click', () => {
    searchBar.style.top = "0";
    searchBar.style.left = "50%";
    searchBar.style.transform = "translateX(-50%)"; 
});

crossIcon.addEventListener('click', () => {
    searchBar.style.top = "-100px";
})
