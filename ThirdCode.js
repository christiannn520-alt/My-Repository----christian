
// DAY AND NIGHT MODE
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeBtn.textContent = isLight ? "🌙" : "☀";
});

// INVENTORY ITEM INTERACTION
const itemCards = document.querySelectorAll(".item-card");
const modal = document.getElementById("itemModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

itemCards.forEach(card => {
    card.querySelector(".item-btn").addEventListener("click", () => {
        modalTitle.textContent = card.dataset.name;
        modalDescription.textContent = card.dataset.description;

        modal.classList.add("show");
    });
});

// CLOSE MODAL
function closeModal() {
    modal.classList.remove("show");
}

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("modalOkay").addEventListener("click", closeModal);

// CLOSE WHEN CLICKING OUTSIDE
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// CLOSE WITH ESCAPE KEY
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});

// WELCOME MESSAGE
console.log("Welcome to Christiann's World! 🌳");
