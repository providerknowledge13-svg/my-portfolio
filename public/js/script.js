let token="";

// Contact form
document.getElementById("contactForm").addEventListener("submit",function(e){
e.preventDefault();
const name=document.getElementById("name").value;
const email=document.getElementById("email").value;
const message=document.getElementById("message").value;

fetch("/api/contact",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,email,message})
})
.then(res=>res.json())
.then(data=>{alert(data.message); document.getElementById("contactForm").reset();});
});

// Fetch projects
function fetchProjects(){
fetch("/api/projects")
.then(res=>res.json())
.then(data=>{
const container=document.getElementById("project-container");
container.innerHTML="";
data.forEach(p=>{
container.innerHTML+=`
<div class="project-card">
<img src="${p.image}" alt="${p.title}">
<h3>${p.title}</h3>
<p>${p.description}</p>
<a href="${p.link}" target="_blank">View Project</a>
</div>`;
});
});
}

// Admin functions
function login(){
const email=document.getElementById("email").value;
const password=document.getElementById("password").value;
fetch("/api/admin/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({email,password})
})
.then(res=>res.json())
.then(data=>{
if(data.token){
token=data.token;
alert("Logged in!");
document.getElementById("login-section").style.display="none";
document.getElementById("admin-section").style.display="block";
fetchAdminProjects();
}else alert("Invalid credentials!");
});
}

// Admin project management
function fetchAdminProjects(){
fetch("/api/projects")
.then(res=>res.json())
.then(data=>{
const table=document.getElementById("project-table");
table.innerHTML="";
data.forEach(p=>{
const row=document.createElement("tr");
row.innerHTML=`<td>${p.title}</td><td>${p.description}</td>
<td><a href="${p.link}" target="_blank">Link</a></td>
<td>${p.image}</td>
<td>
<button onclick="editProject('${p._id}')">Edit</button>
<button onclick="deleteProject('${p._id}')">Delete</button>
</td>`;
table.appendChild(row);
});
});

}

function addProject(){
fetch("/api/projects",{
method:"POST",
headers:{"Content-Type":"application/json","Authorization":token},
body:JSON.stringify({
title:document.getElementById("title").value,
description:document.getElementById("description").value,
link:document.getElementById("link").value,
image:document.getElementById("image").value
})
})
.then(res=>res.json())
.then(data=>{
alert("Project Added!");
document.getElementById("title").value="";
document.getElementById("description").value="";
document.getElementById("link").value="";
document.getElementById("image").value="";
fetchAdminProjects();
});
}

function deleteProject(id){
fetch(`/api/projects/${id}`,{method:"DELETE", headers:{"Authorization":token}})
.then(res=>res.json())
.then(data=>{alert(data.message); fetchAdminProjects();});
}

function editProject(id){
const title=prompt("New Title:");
const desc=prompt("New Description:");
const link=prompt("New Link:");
const image=prompt("New Image URL:");
fetch(`/api/projects/${id}`,{
method:"PUT",
headers:{"Content-Type":"application/json","Authorization":token},
body:JSON.stringify({title,description:desc,link,image})
}).then(res=>res.json()).then(data=>{alert("Project Updated!"); fetchAdminProjects();});
}

// Initial project load
fetchProjects();

// Typed.js Hero Animation
var typed = new Typed('.hero-typed', {
  strings: ['Web Developer', 'Programmer', 'Graphic Designer', 'Database Expert'],
  typeSpeed: 100,
  backSpeed: 50,
  loop: true
});

// Load Projects from backend
fetch("/api/projects")
.then(res => res.json())
.then(data => {
  let html = "";
  data.forEach(p => {
    html += `
      <div class="project-card">
        <img src="${p.image || 'images/sample-project.jpg'}" alt="${p.title}">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <a href="${p.link}" target="_blank">View Project</a>
      </div>
    `;
  });
  document.getElementById("projects-list").innerHTML = html;
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  fetch("/api/contact", {
    method:"POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      message: message.value
    })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
});

// Animate skill bars on scroll
window.addEventListener("scroll", () => {
  const skillBars = document.querySelectorAll(".progress");
  skillBars.forEach(bar => {
    bar.style.width = bar.style.width || bar.getAttribute("style");
  });
});