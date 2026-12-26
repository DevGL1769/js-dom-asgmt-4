const colorBox = document.querySelector('.color-box');
const button = document.getElementsByTagName('button')[0];

const colorString = '0123456789ABCDEF';

function generateHexCode(){

    let hex = '#';

    for(let i=0;i<6;i++) {
        const idx = Math.floor(Math.random() * colorString.length);
        hex+=colorString[idx];
    }

    return hex;
}

button.addEventListener('click', () => {
    colorBox.style.backgroundColor = generateHexCode();
})