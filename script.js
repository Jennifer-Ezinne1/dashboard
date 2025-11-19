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

const profile = document.getElementById("profile");

profile.addEventListener("click", () =>{
    sidebar.classList.toggle("active");
})

const Assignment = document.getElementById("Assignment");

Assignment.addEventListener("click", () =>{
    sidebar.classList.toggle("active");
})

const Setting = document.getElementById("Setting");

Setting.addEventListener("click", () =>{
    sidebar.classList.toggle("active");
})

const Contact = document.getElementById("Contact");

Contact.addEventListener("click", () =>{
    sidebar.classList.toggle("active");
})

const logout = document.getElementById("logout");

logout.addEventListener("click", () =>{
    sidebar.classList.toggle("active");
})


