const TAB_DATA = {
    about: 'Varanasi is one of the oldest living cities in the world. Its prominence in Hindu mythology is virtually unrevealed. Mark Twain, the English author and literature, who was enthralled by the legend and sanctity of Benaras, once wrote, "Benaras is older than history, older than tradition, older even than legend and looks twice as old as all of them put together".',
    time: "Best time to visit is from October to March, when the weather is pleasant for ghat walks and boat rides.",
    attractions: "Key attractions include Dashashwamedh Ghat, Assi Ghat, Kashi Vishwanath Temple, and Sarnath."
};

const tabButtons = document.querySelectorAll(".tab-btn");
const contentEl = document.querySelector(".content-text");

let activeTab = "about";

function renderTabs() {
    tabButtons.forEach((btn) => {
        if (btn.dataset.tab === activeTab) {
            btn.classList.add("is-active");
        } else {
            btn.classList.remove("is-active");
        }
    });
    contentEl.textContent = TAB_DATA[activeTab];
}

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        renderTabs();
    });
});

renderTabs();