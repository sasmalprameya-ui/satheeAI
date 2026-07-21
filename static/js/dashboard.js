const username = document.getElementById("username");

if (username) {

    const savedName = localStorage.getItem("userName");

    if (savedName) {
        username.textContent = savedName;
    }

}

// ================= Dashboard =================

const locationText = document.getElementById("location");

if (locationText) {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(

            function(position){

                const latitude = position.coords.latitude.toFixed(5);
                const longitude = position.coords.longitude.toFixed(5);

                locationText.innerHTML =
                `📍 ${latitude}, ${longitude}`;

            },

            function(){

                locationText.innerHTML =
                "📍 Location permission denied";

            }

        );

    }

}

const dashboardPhoto = document.getElementById("dashboardProfilePhoto");
const savedPhoto = localStorage.getItem("profilePhoto");

if (dashboardPhoto && savedPhoto) {
    dashboardPhoto.src = savedPhoto;
}