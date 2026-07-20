const analyseBtn = document.getElementById("analyseBtn");
const analysisCard = document.getElementById("analysisCard");
const routeResults = document.getElementById("routeResults");

analyseBtn.addEventListener("click", () => {

    analysisCard.style.display = "block";

    routeResults.style.display = "none";

    setTimeout(() => {

        analysisCard.style.display = "none";

        routeResults.style.display = "block";

    }, 2000);

});