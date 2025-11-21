//select the menu button and sidebar
const menubtn = document.getElementById("menubtn");

const sidebar = document.querySelector(".sidebar");

// toggle the sidebsr when clicking the menu butten
menubtn.addEventListener("click", () =>{
    sidebar.classList.toggle("active");
})

//toggle the sidebar when clicking the list icon
const search = document.getElementById("search");

search.addEventListener("click", () =>{
    sidebar.classList.toggle("active");
})

const Dashboard = document.getElementById("Dashboard");

Dashboard.addEventListener("click", () =>{
    sidebar.classList.toggle("active");
})




