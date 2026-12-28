// ============================================================================
// Word Cloud DOM Assignment — Implementation Blueprint
// ============================================================================

// 1. DOM References
//    - Query .word-cloud-container, input[type='text'], and button.
const wordCloudCont = document.querySelector(".word-cloud-container");
const wordIn = document.querySelector("input[type='text']");
const button = document.querySelector("button");

// 2. State Structure
//    - Store word frequencies in an object/Map (e.g., { yourself: 5, beautiful: 4, ... }).
//    - Seed the initial words from the screenshot so the cloud isn't empty on load.
//    - Optionally track a min/max font size range (e.g., 12px to 48px) as constants.
const wordMap = new Map([
    ["yourself", 5],
    ["beautiful", 4],
    ["lovely", 3],
    ["written", 3],
    ["where", 2],
    ["who", 2],
    ["awesome", 2],
    ["name", 1],
    ["victory", 1],
    ["food", 1],
]);

// 3. Input Validation & Normalization
//    - On button click (and optionally Enter key on input):
//      - Read wordIn.value, trim whitespace, and lowercase it.
//      - Guard against empty strings: alert/return early before mutating state.
// 4. State Update
//    - Increment wordMap[word] using nullish coalescing (?? 0) + 1.
//    - Clear wordIn.value and optionally refocus the input.

button.addEventListener('click', () => {
    if(wordIn.value.trim() === "") {
        alert("Enter valid word");
        return;
    }
    const word = wordIn.value.trim().toLowerCase();
    if (wordMap.has(word)) {
        wordMap.set(word, wordMap.get(word) + 1);
    } else {
        wordMap.set(word, 1);
    }
    wordIn.value = "";
    wordIn.focus();
    renderCloud();
})

wordIn.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        button.click();
    }
});

// 6. Font-Size Scaling Helper
//    - Compute minCount and maxCount across Object.values(wordMap).
//    - If wordMap is empty, return early.
//    - If maxCount === minCount, return a midpoint font size (avoids 0/0 NaN).
//    - Otherwise normalize: ratio = (count - minCount) / (maxCount - minCount)
//      and interpolate between minFontSize and maxFontSize.
const MIN_FONT = 14;
const MAX_FONT = 44;

function getFontSize(count, minCount, maxCount) {
    if(maxCount === minCount) return (MIN_FONT + MAX_FONT) / 2;
    const ratio = (count - minCount) / (maxCount - minCount);
    return Math.round(MIN_FONT + ratio * (MAX_FONT - MIN_FONT));
}

// 7. Rendering the Cloud
//    - Clear wordCloudCont (replaceChildren() or innerHTML = "").
//    - Loop over Object.entries(wordMap) (optionally sort or lightly shuffle).
//    - For each [word, count]:
//      - Create a <span> (or inline element).
//      - Set textContent = word (safe against HTML injection).
//      - Set style.fontSize using the scaling helper.
//      - Append to wordCloudCont.
function renderCloud() {
    const counts = [...wordMap.values()];
    if(counts.length === 0) return;
    // compute minCount / maxCount, clear container, create spans, append
    const minCount = Math.min(...counts);
    const maxCount = Math.max(...counts);
    wordCloudCont.replaceChildren();
    for (const [word, count] of wordMap) {
        const span = document.createElement('span');
        span.textContent = word;
        span.style.fontSize = `${getFontSize(count, minCount, maxCount)}px`;
        wordCloudCont.appendChild(span);
    }
}

// 8. Initial Render
//    - Call your render function once at the bottom of the script.
renderCloud();