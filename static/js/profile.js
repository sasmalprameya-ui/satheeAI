const profileForm = document.querySelector("form");

profileForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const fullname = document.querySelector('input[name="fullname"]').value;
const phone = document.querySelector('input[name="phone"]').value;
const dob = document.querySelector('input[name="dob"]').value;
const gender = document.querySelector('select[name="gender"]').value;

    alert("Saving:" + fullname);

    localStorage.setItem("userName", fullname);
localStorage.setItem("userPhone", phone);
localStorage.setItem("userDOB", dob);
localStorage.setItem("userGender", gender);

window.location.href = "/verification";

});