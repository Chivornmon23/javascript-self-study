const limitCount = document.getElementById("limitCount");

function getSavedLimit() {
    const raw = localStorage.getItem("rpsLimit");
    const parsed = raw === null ? 5 : Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 5;
}

if (limitCount) {
    limitCount.textContent = String(getSavedLimit());
}

function buyPlan(extraChances) {
    const newLimit = getSavedLimit() + extraChances;
    localStorage.setItem("rpsLimit", String(newLimit));

    if (limitCount) {
        limitCount.textContent = String(newLimit);
    }
    window.location.href = "index.html";
}