let navbar = document.querySelector(".header .navbar");
let searchForm = document.querySelector(".header .search-form");

document.getElementById("menu-btn").onclick = () => {
  navbar.classList.toggle("active");
};
document.getElementById("search-btn").onclick = () => {
  searchForm.classList.toggle("active");
};

window.onscroll = () => {
  navbar.classList.remove('active');
  searchForm.classList.remove("active");
};