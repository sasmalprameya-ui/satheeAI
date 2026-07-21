// Load user details
document.getElementById("profileName").textContent = "Prameya Sasmal";
document.getElementById("profilePhone").textContent = "+91 9876543210";
document.getElementById("profileDOB").textContent = "15 May 2004";
document.getElementById("profileGender").textContent = "Female";
document.getElementById("profileVolunteerId").textContent = "SAT-VOL-1024";
document.getElementById("profileRegion").textContent = "Kolkata, West Bengal";

// Change Profile Photo
const photoInput = document.getElementById("photoInput");
const profilePhoto = document.getElementById("profilePhoto");

const savedPhoto = localStorage.getItem("profilePhoto");

if (savedPhoto) {
    profilePhoto.src = savedPhoto;
}

photoInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        profilePhoto.src = e.target.result;
        localStorage.setItem("profilePhoto", e.target.result);

    };

    reader.readAsDataURL(file);

});