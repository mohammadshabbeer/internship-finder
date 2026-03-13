/* ===============================
   INTERNSHIP DATA (FRONTEND DEMO)
=================================*/

const jobs = [

{
title: "Web Development Intern",
skill: "html",
type: "Remote",
paid: "Paid",
company: "TechSoft"
},

{
title: "Java Developer Intern",
skill: "java",
type: "Hybrid",
paid: "Paid",
company: "Infosys"
},

{
title: "Python Data Intern",
skill: "python",
type: "Remote",
paid: "Unpaid",
company: "DataLabs"
},

{
title: "UI UX Intern",
skill: "design",
type: "Local",
paid: "Paid",
company: "Creative Studio"
}

];



/* ===============================
   SEARCH JOBS BASED ON SKILLS
=================================*/

function searchJobs(){

let skillInput = document.getElementById("skillInput");

if(!skillInput){
return;
}

let skill = skillInput.value.toLowerCase().trim();

if(skill === ""){
alert("Please enter a skill");
return;
}

localStorage.setItem("skill", skill);

/* redirect to jobs page */
window.location.href = "jobs.html";

}



/* ===============================
   DISPLAY JOBS ON JOBS PAGE
=================================*/

document.addEventListener("DOMContentLoaded", function(){

let container = document.getElementById("jobList");

if(container){

let skill = localStorage.getItem("skill");

if(!skill){

container.innerHTML = "<p>Please search a skill first.</p>";
return;

}

let filtered = jobs.filter(job =>
job.skill.toLowerCase().includes(skill)
);

if(filtered.length === 0){

container.innerHTML = "<h3>No internships found for this skill.</h3>";
return;

}

filtered.forEach(job => {

container.innerHTML += `

<div class="job-card">

<h3>${job.title}</h3>

<p><strong>Company:</strong> ${job.company}</p>

<p class="job-type"><strong>Type:</strong> ${job.type}</p>

<p class="job-paid"><strong>Internship:</strong> ${job.paid}</p>

<button onclick="applyJob()">Apply</button>

</div>

`;

});

}

});



/* ===============================
   APPLY BUTTON
=================================*/

function applyJob(){

alert("Application submitted successfully!");

}



/* ===============================
   LOGIN FUNCTION
=================================*/

function loginUser(){

let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();

if(email === "" || password === ""){
alert("Please fill all fields");
return;
}

fetch("backend/login.php", {

method: "POST",

headers:{
"Content-Type":"application/x-www-form-urlencoded"
},

body:`email=${email}&password=${password}`

})

.then(response => response.text())

.then(data => {

if(data === "success"){

alert("Login successful");

window.location.href = "index.html";

}
else{

alert("Invalid Email or Password");

}

})

.catch(error => {

console.log("Error:", error);
alert("Server error. Please try again.");

});

}



/* ===============================
   REGISTER FUNCTION
=================================*/

function registerUser(){

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();
let skills = document.getElementById("skills").value.trim();

if(name === "" || email === "" || password === "" || skills === ""){

alert("Please fill all fields");

return;

}

fetch("backend/register.php",{

method:"POST",

headers:{
"Content-Type":"application/x-www-form-urlencoded"
},

body:`name=${name}&email=${email}&password=${password}&skills=${skills}`

})

.then(response => response.text())

.then(data => {

if(data === "success"){

alert("Registration Successful");

window.location.href = "login.html";

}
else{

alert("Registration failed");

}

})

.catch(error => {

console.log(error);

alert("Server error");

});

}