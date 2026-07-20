const helpBtn = document.getElementById("helpBtn");
const navigateBtn = document.getElementById("navigateBtn");
const helpTitle = document.getElementById("helpTitle");
const status = document.getElementById("status");
const helpCard = document.getElementById("helpCard");

helpBtn.addEventListener("click", function(){

    helpTitle.innerHTML = "🤝 You're Helping Sakshi";

    status.innerHTML = "Status: Help Accepted";

    helpBtn.style.display = "none";

    navigateBtn.style.display = "block";

    helpCard.classList.add("help-accepted");

});