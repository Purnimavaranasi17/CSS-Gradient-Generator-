const color1 = document.getElementById('color1');
const color2 = document.getElementById('color2');
const direction = document.getElementById('direction');
const cssCode = document.getElementById('css-code');
const copyBtn = document.getElementById('copy-btn');
const randomBtn = document.getElementById('random-btn');

function setGradient() {
    const gradientString = `linear-gradient(${direction.value}, ${color1.value}, ${color2.value})`;
    document.body.style.background = gradientString;
    cssCode.value = `background: ${gradientString};`;
}

function getRandomHexColor() {
    const chars = '0123456789abcdef';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        const randomIndex = Math.floor(Math.random() * 16);
        color += chars[randomIndex];
    }
    return color;
}

function randomizeGradients() {
    const newColor1 = getRandomHexColor();
    const newColor2 = getRandomHexColor();
    color1.value = newColor1;
    color2.value = newColor2;
    setGradient();
}

function copyToClipboard() {
    cssCode.select();
    document.execCommand('copy'); 
    
    const originalText = copyBtn.innerText;
    copyBtn.innerText = "Copied! 🎉";
    copyBtn.style.background = "#2ecc71";
    
    setTimeout(() => {
        copyBtn.innerText = originalText;
        copyBtn.style.background = "#333";
    }, 1500);
}

color1.addEventListener('input', setGradient);
color2.addEventListener('input', setGradient);
direction.addEventListener('change', setGradient);
randomBtn.addEventListener('click', randomizeGradients);
copyBtn.addEventListener('click', copyToClipboard);

setGradient();