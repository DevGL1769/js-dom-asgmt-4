const bgColorIn = document.getElementById('bg-color');
const fontColor = document.getElementById('txt-color');
const fontSize = document.getElementById('txt-size');
const fontWeight = document.getElementById('txt-weight');
const padding = document.getElementById('padding');
const borderRadius = document.getElementById('border-radius');
const appButton = document.querySelector('button');
const buttonStyle = document.querySelector('.button-style');

appButton.addEventListener('click', () => {
    if(bgColorIn.value.trim()) {
        buttonStyle.style.backgroundColor = bgColorIn.value.trim();
    }
    if(fontColor.value.trim()){
        buttonStyle.style.color = fontColor.value.trim();
    }
    if(fontSize.value){
        buttonStyle.style.fontSize = `${fontSize.value}px`;
    }
    if(fontWeight.value){
        buttonStyle.style.fontWeight = fontWeight.value;
    }
    if(padding.value) {
        buttonStyle.style.padding = `${padding.value}px`;
    }
    if(borderRadius.value){
        buttonStyle.style.borderRadius = `${borderRadius.value}px`;
    }
})