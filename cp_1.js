// Element references
const form = document.getElementById("feedback-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const commentsInput = document.getElementById("comments");

const nameCount = document.getElementById("name-count");
const emailCount = document.getElementById("email-count");
const charCount = document.getElementById("char-count");

const validationMessage = document.getElementById("validation-message");
const feedbackDisplay = document.getElementById("feedback-display");


// Character count

form.addEventListener("input", function (event) {
    const field = event.target;
    const len = field.value.length;

    if (field.id === "name") {
        nameCount.textContent = "Characters: " + len;
    }

    if (field.id === "email") {
        emailCount.textContent = "Characters: " + len;
    }

    if (field.id === "comments") {
        charCount.textContent = "Characters: " + len + " / 300";
    }
});

// Tooltip for comments field

form.addEventListener("mouseover", function (event) {
    if (event.target.id === "comments") {
        document.querySelector(".tooltip").style.display = "block";
    }
});
 
form.addEventListener("mouseout", function (event) {
    if (event.target.id === "comments") {
        document.querySelector(".tooltip").style.display = "none";
    }
});
 
 // Validation and form submission — prevents default, checks each field individually

form.addEventListener("submit", function (event) {
    event.preventDefault();
 
    // Reset all error messages
    document.querySelectorAll(".error-msg").forEach(el => el.style.display = "none");
    validationMessage.textContent = "";
 
    let valid = true;
 
    // Validate each field

    if (nameInput.value.trim() === "") {
        document.getElementById("name-error").style.display = "block";
        valid = false;
    }
 
    
    if (emailInput.value.trim() === "" || !emailInput.checkValidity()) {
        document.getElementById("email-error").style.display = "block";
        valid = false;
    }
 
   
    if (commentsInput.value.trim() === "") {
        validationMessage.textContent = "Comments are required.";
        valid = false;
    }
 
// If all fields are valid, submit the form

    if (!valid) return;
    
 // Dynamically create a new feedback entry

    const feedbackEntry = document.createElement("div");
    feedbackEntry.classList.add("feedback-entry");
    feedbackEntry.innerHTML = `
        <h3>${nameInput.value}</h3>
        <p><strong>Email:</strong> ${emailInput.value}</p>
        <p>${commentsInput.value}</p>
    `;
    feedbackDisplay.appendChild(feedbackEntry);

 // Reset the form

    form.reset();
    nameCount.textContent = "Characters: 0";
    emailCount.textContent = "Characters: 0";
    charCount.textContent = "Characters: 0 / 300";
});
 
 // Event bubbling — stopPropagation prevents form clicks reaching the background

document.body.addEventListener("click", function () {
    console.log("Background clicked");
});
 
form.addEventListener("click", function (event) {
    event.stopPropagation();
});