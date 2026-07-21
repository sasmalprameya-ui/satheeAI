const registerBtn = document.getElementById("registerBtn");

registerBtn.addEventListener("click", function () {

    // Check all declarations
    const checkboxes = document.querySelectorAll(".declaration input[type='checkbox']");

    for (let box of checkboxes) {
        if (!box.checked) {
            alert("Please accept all declarations to continue.");
            return;
        }
    }

    // Fetch user name
    const userName = localStorage.getItem("userName") || "User";

    // Fetch region
    const state = document.getElementById("state").value;
    const city = document.getElementById("city").value.trim();
    const area = document.getElementById("area").value.trim();

    if (state === "Select your state" || city === "") {
        alert("Please complete your region details.");
        return;
    }

    // Generate Volunteer ID
    const volunteerId =
        "SAT-V-" +
        new Date().getFullYear() +
        "-" +
        Math.floor(100000 + Math.random() * 900000);

    // Display values
    document.getElementById("volunteerName").textContent = userName;
    document.getElementById("volunteerId").textContent = volunteerId;

    let region = state + ", " + city;

    if (area !== "") {
        region += " • " + area;
    }

    document.getElementById("volunteerRegion").textContent = region;

    localStorage.setItem("volunteerId", volunteerId);
localStorage.setItem("volunteerRegion", region);

    // Hide registration form
    document.querySelector(".volunteer-card").style.display = "none";

    // Show ID Card
    document.getElementById("volunteerCard").style.display = "block";

    

});