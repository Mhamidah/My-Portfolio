console.log("javascript is connected ");
function calculateGPA() {
    const marks = Number(document.getElementById("marks").value);
    const result = document.getElementById("gpa-result");

    if (isNaN(marks) || marks < 0 || marks > 100) {
        result.textContent = "Please enter valid marks (0–100)";
        result.style.color = "red";
        return;
    }

    let gpa;
    let classification;

    if (marks >= 70) {
        gpa = 4.0;
        classification = "First Class";
    } else if (marks >= 60) {
        gpa = 3.5;
        classification = "Second Class Upper";
    } else if (marks >= 50) {
        gpa = 3.0;
        classification = "Second Class Lower";
    } else {
        gpa = 2.0;
        classification = "Fail";
    } 

    result.textContent =` GPA ${gpa} (${classification})`;
    result.style.color = "green";
}
document.getElementById("gpa-form").addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    calculateGPA(); // call your existing function
});


const darkBtn = document.getElementById("dark-mode-btn");

darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("form-msg");

    if (name === "" || email === "" || message === "") {
        msg.textContent = "All fields are required.";
        msg.style.color = "red";
        return;
    }

    msg.textContent = "Message sent successfully!";
    msg.style.color = "green";

    // clear form
    this.reset();
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});