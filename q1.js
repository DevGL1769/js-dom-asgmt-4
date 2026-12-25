const inp1 = document.querySelector('.number-one');
const inp2 = document.querySelector('.number-two');

const result = document.querySelector('.number-result');
const resultText = document.querySelector('.result-text');

const restartB = document.querySelector('.restart');
const checkB = document.querySelector('.check');

function getRandomInt(min, max){
    // 1. Random decimal from 0 (included) up to 0.999... (1 is never reached)
    const decimal = Math.random();

    // 2. Count how many integers are in the range (e.g., 1 to 10 has 10 numbers: 10 - 1 + 1)
    const rangeSize = max - min + 1;

    // 3. Stretch the decimal across that range (0 up to rangeSize - 0.001...)
    const scaled = decimal * rangeSize;

    // 4. Drop the decimal part to get a clean integer from 0 to (rangeSize - 1)
    const wholeFromZero = Math.floor(scaled);

    // 5. Shift the starting point from 0 up to min
    const finalNumber = wholeFromZero + min;
    
    return finalNumber;
}

inp1.value = getRandomInt(1, 100);
inp2.value = getRandomInt(1, 100);
result.value = "";

checkB.addEventListener('click', () => {
    if(result.value.trim() === "") {
        alert("Enter valid Number");
    } else {
        if(Number(inp1.value) + Number(inp2.value) === Number(result.value)){
            resultText.textContent = "Congratulations! You got it correct!";
            resultText.style.backgroundColor = "green";
            resultText.style.color = "white";
        } else {
            resultText.textContent = "Please try again";
            resultText.style.backgroundColor = "red";
        }
    }
})

restartB.addEventListener('click', () => {
    inp1.value = getRandomInt(1, 100);
    inp2.value = getRandomInt(1, 100);
    result.value = "";
    resultText.textContent = "";
    resultText.style.backgroundColor = "";
    resultText.style.color = "";
})