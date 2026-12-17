let alumni = [
    {
        id: 1,
        name: "John Doe",
        email: "john@alumni.edu",
        batch: "2018",
        location: "Chennai",
        profession: "Software Engineer",
        bio: "Passionate about building products.",
        photo: "john.jpg",
        social: { linkedin: "#", twitter: "#" }
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@alumni.edu",
        batch: "2019",
        location: "Mumbai",
        profession: "Data Scientist",
        bio: "Data enthusiast.",
        photo: "jane.jpg",
        social: { linkedin: "#", twitter: "#" }
    },
    {
        id: 3,
        name: "Arun Kumar",
        email: "arun@alumni.edu",
        batch: "2020",
        location: "Bangalore",
        profession: "Frontend Developer",
        bio: "Creating modern and responsive websites.",
        photo: "arun.jpg",
        social: { linkedin: "#", twitter: "#" }
    },
    {
        id: 4,
        name: "Priya Sharma",
        email: "priya@alumni.edu",
        batch: "2021",
        location: "Coimbatore",
        profession: "UI/UX Designer",
        bio: "Passionate about creative designs.",
        photo: "priya.jpg",
        social: { linkedin: "#", twitter: "#" }
    },
    {
        id: 5,
        name: "Rahul Verma",
        email: "rahul@alumni.edu",
        batch: "2017",
        location: "Hyderabad",
        profession: "Full Stack Developer",
        bio: "Building innovative web applications.",
        photo: "rahul.jpg",
        social: { linkedin: "#", twitter: "#" }
    },
    {
        id: 6,
        name: "Sneha Reddy",
        email: "sneha@alumni.edu",
        batch: "2022",
        location: "Chennai",
        profession: "Digital Marketing Executive",
        bio: "Interested in digital marketing strategies.",
        photo: "sneha.jpg",
        social: { linkedin: "#", twitter: "#" }
    },
    {
        id: 7,
        name: "Karthik Raj",
        email: "karthik@alumni.edu",
        batch: "2016",
        location: "Pune",
        profession: "Data Analyst",
        bio: "Turning data into meaningful insights.",
        photo: "karthik.jpg",
        social: { linkedin: "#", twitter: "#" }
    },
    {
        id: 8,
        name: "Divya Nair",
        email: "divya@alumni.edu",
        batch: "2023",
        location: "Kochi",
        profession: "Software Tester",
        bio: "Focused on software quality and testing.",
        photo: "divya.jpg",
        social: { linkedin: "#", twitter: "#" }
    },
    {
        id: 9,
        name: "Vikram Singh",
        email: "vikram@alumni.edu",
        batch: "2019",
        location: "Delhi",
        profession: "Cloud Engineer",
        bio: "Exploring cloud computing technologies.",
        photo: "vikram.jpg",
        social: { linkedin: "#", twitter: "#" }
    },
    {
        id: 10,
        name: "Meena Krishnan",
        email: "meena@alumni.edu",
        batch: "2024",
        location: "Madurai",
        profession: "Web Developer",
        bio: "Enthusiastic about web development.",
        photo: "meena.jpg",
        social: { linkedin: "#", twitter: "#" }
    }
];
// Samplealumni.forEach events data
let events = [
    {
        id: 1,
        title: "Annual Alumni Meet 2026",
        description: "Join us for the annual gathering and reconnect with old friends.",
        date: "2026-12-20",
        location: "Chennai",
        attendees: 120
    },
    {
        id: 2,
        title: "Tech Innovation Workshop",
        description: "Explore the latest technologies and innovation trends.",
        date: "2027-01-15",
        location: "Bangalore",
        attendees: 85
    },
    {
        id: 3,
        title: "Career Guidance Seminar",
        description: "Get career advice and guidance from experienced alumni.",
        date: "2027-02-10",
        location: "Coimbatore",
        attendees: 100
    },
    {
        id: 4,
        title: "Alumni Networking Meetup",
        description: "Connect with fellow alumni and build professional relationships.",
        date: "2027-03-05",
        location: "Mumbai",
        attendees: 90
    },
    {
        id: 5,
        title: "Entrepreneurship Summit 2027",
        description: "Learn about startups, business ideas and entrepreneurship.",
        date: "2027-04-12",
        location: "Hyderabad",
        attendees: 150
    }
];

console.log("Alumni Data:", alumni);
console.log("Events Data:", events);
// Display Alumni Details
// Display Alumni Details

let alumniList = document.getElementById("alumni-list");

alumni.forEach(function(person) {
    alumniList.innerHTML += `
        <div class="alumni-card">

            <img src="${person.photo}" alt="${person.name}" class="alumni-photo">

            <h3>${person.name}</h3>
            <p>${person.profession}</p>
            <p>${person.batch} Batch</p>
            <p>${person.location}</p>
            <p>${person.bio}</p>

        </div>
    `;
});
// Alumni Search Function
let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    let searchText = searchInput.value.toLowerCase();

    let filteredAlumni = alumni.filter(function(person) {
        return (
            person.name.toLowerCase().includes(searchText) ||
            person.profession.toLowerCase().includes(searchText) ||
            person.location.toLowerCase().includes(searchText)
        );
    });

    alumniList.innerHTML = "";

    filteredAlumni.forEach(function(person) {
        alumniList.innerHTML += `
            <div class="alumni-card">
                <img src="${person.photo}" alt="${person.name}" class="alumni-photo">
                <h3>${person.name}</h3>
                <p>${person.profession}</p>
                <p>${person.batch} Batch</p>
                <p>${person.location}</p>
                <p>${person.bio}</p>
            </div>
        `;
    });
});
// Display Events
let eventsList = document.getElementById("events-list");

eventsList.innerHTML = "";

events.forEach(function(event) {

    eventsList.innerHTML += `
        <div class="job-card">

            <h3>${event.title}</h3>

            <p>${event.description}</p>

            <p>Date: ${event.date}</p>

            <p>Location: ${event.location}</p>

            <p>Attendees: ${event.attendees}</p>

            <button class="register-btn">
                Register Now
            </button>

        </div>
    `;

});
// Job Data

let jobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "ABC Technologies",
        location: "Chennai",
        type: "Full Time"
    },
    {
        id: 2,
        title: "Data Analyst",
        company: "XYZ Solutions",
        location: "Bangalore",
        type: "Internship"
    },
    {
        id: 3,
        title: "UI/UX Designer",
        company: "Creative Solutions",
        location: "Mumbai",
        type: "Full Time"
    },
    {
        id: 4,
        title: "Python Developer",
        company: "Tech Mahindra",
        location: "Hyderabad",
        type: "Full Time"
    },
    {
        id: 5,
        title: "Web Development Intern",
        company: "Digital World",
        location: "Coimbatore",
        type: "Internship"
    },
    {
        id: 6,
        title: "Software Engineer",
        company: "Infosys",
        location: "Pune",
        type: "Full Time"
    },
    {
        id: 7,
        title: "Java Developer",
        company: "TCS",
        location: "Chennai",
        type: "Internship"
    }
];
// Display Jobs

let jobsList = document.getElementById("jobs-list");

jobs.forEach(function(job) {
    jobsList.innerHTML += `
        <div class="job-card">
            <h3>${job.title}</h3>
            <p>Company: ${job.company}</p>
            <p>Location: ${job.location}</p>
            <p>Type: ${job.type}</p>
            <button class="apply-btn">Apply Now</button>
        </div>
    `;
});
// Job Search Function

let jobSearch = document.getElementById("jobSearch");

jobSearch.addEventListener("input", function() {

    let searchText = jobSearch.value.toLowerCase();

    let filteredJobs = jobs.filter(function(job) {
        return (
            job.title.toLowerCase().includes(searchText) ||
            job.company.toLowerCase().includes(searchText) ||
            job.location.toLowerCase().includes(searchText)
        );
    });

    jobsList.innerHTML = "";

    filteredJobs.forEach(function(job) {
        jobsList.innerHTML += `
            <div class="job-card">
                <h3>${job.title}</h3>
                <p>Company: ${job.company}</p>
                <p>Location: ${job.location}</p>
                <p>Type: ${job.type}</p>
                <button class="apply-btn">Apply Now</button>
            </div>
        `;
    });

});
// 1. Event Registration



eventsList.addEventListener("click", function(e) {

    if (e.target.classList.contains("register-btn")) {

        alert("Event registration successful!");

    }

});


// 2. Mentorship Functionality

let mentorButtons = document.querySelectorAll(".mentor-btn");

mentorButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let mentorName = button.parentElement.querySelector("h3").textContent;

        alert("Your mentorship request for " + mentorName + " has been submitted!");

    });

});


// 3. Fundraising Functionality

let donateBtn = document.getElementById("donateBtn");

donateBtn.addEventListener("click", function() {

    alert("Thank you for your interest in supporting student education!");

});


// 4. Profile Edit Functionality

let editProfileBtn = document.getElementById("editProfileBtn");

editProfileBtn.addEventListener("click", function() {

    let newName = prompt("Enter your name:");

    if (newName !== null && newName.trim() !== "") {

        document.getElementById("profileName").textContent = newName;

        alert("Profile updated successfully!");

    }

});


// 5. Admin Dashboard Functionality

let adminButtons = document.querySelectorAll(".admin-btn");

adminButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let sectionName = button.parentElement.querySelector("h3").textContent;

        alert("You selected " + sectionName);

    });

});
// Apply Now Button Functionality

document.getElementById("jobs-list").addEventListener("click", function(event) {

    if (event.target.classList.contains("apply-btn")) {
        alert("Your application interest has been recorded!");
    }

});