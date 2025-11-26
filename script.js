document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("msgError").textContent = "";

    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required.";
        valid = false;
    }

    if (email === "" || !email.includes("@")) {
        document.getElementById("emailError").textContent = "Enter a valid email.";
        valid = false;
    }

    if (message === "") {
        document.getElementById("msgError").textContent = "Message is required.";
        valid = false;
    }

    if (valid) {
        alert("Form submitted successfully!");
        document.getElementById("contactForm").reset();
    }
});


function addTask() {
    const text = document.getElementById("taskInput").value.trim();
    if (text === "") return;

    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    taskDiv.innerHTML = `
        <span>${text}</span>
        <button onclick="removeTask(this)">Delete</button>
    `;

    document.getElementById("taskList").appendChild(taskDiv);
    document.getElementById("taskInput").value = "";
}

function removeTask(btn) {
    btn.parentElement.remove();
}


