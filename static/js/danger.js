window.addEventListener("load", () => {

    const loadingScreen = document.getElementById("loadingScreen");
    const statusCard = document.getElementById("statusCard");

    setTimeout(() => {
        loadingScreen.style.display = "none";
        statusCard.style.display = "flex";
    }, 3000);

});