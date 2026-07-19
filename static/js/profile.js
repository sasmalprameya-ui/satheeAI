const profileForm = document.querySelector("form");

profileForm.addEventListener("submit", function () {

    const fullname = document.querySelector('input[name="fullname"]').value;

    alert("Saving:" + fullname);

    localStorage.setItem("userName", fullname);

});