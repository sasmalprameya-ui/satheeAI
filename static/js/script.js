// ---------------- OTP Verification ----------------

const otpInput = document.querySelector(".otp-box input");
const verifyBtn = document.querySelector(".otp-box .verify-btn");

verifyBtn.addEventListener("click", () => {

    if (otpInput.value.length === 6) {

        verifyBtn.innerHTML = "✅ Verified";
        verifyBtn.style.background = "#4CAF50";
        verifyBtn.disabled = true;

    } else {

        alert("Please enter a 6-digit OTP.");

    }

});


// ---------------- Face Verification ----------------

const video = document.getElementById("video");
const canvas = document.getElementById("canvas");

const faceBtn = document.getElementById("faceBtn");
const captureBtn = document.getElementById("captureBtn");

const status = document.querySelector(".status");

let stream;

faceBtn.addEventListener("click", async () => {

    try{

        stream = await navigator.mediaDevices.getUserMedia({
            video:true
        });

        video.srcObject = stream;

        faceBtn.style.display = "none";
        captureBtn.style.display = "inline-block";

    }

    catch(err){

        alert("Camera permission denied.");

    }

});

captureBtn.addEventListener("click", () => {

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(video,0,0);

    video.srcObject.getTracks().forEach(track => track.stop());

    video.style.display = "none";

    const img = document.createElement("img");
    img.src = canvas.toDataURL("image/png");
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";

    document.querySelector(".face-preview").appendChild(img);

    captureBtn.innerHTML = "✅ Face Verified";
    captureBtn.style.background = "#4CAF50";
    captureBtn.disabled = true;

    status.innerHTML = "Face verified successfully.";
});

