const reader = document.querySelector('#reader');
const text = document.querySelector('#reader-text');
const fontSelect = document.querySelector('#font');
const sizeInput = document.querySelector('#size');
const colorInput = document.querySelector('#color');
const lineInput = document.querySelector('#line');
const popup = document.querySelector('#popup');

fontSelect.onchange = () => {
  text.style.fontFamily = fontSelect.value;
};

sizeInput.oninput = () => {
  text.style.fontSize = sizeInput.value + 'px';
};

colorInput.oninput = () => {
  text.style.color = colorInput.value;
};

lineInput.oninput = () => {
  text.style.lineHeight = lineInput.value; // без единиц: множитель
};

document.querySelectorAll('.circle').forEach((circle) => {
  circle.onclick = () => {
    reader.style.backgroundColor = circle.dataset.bg;
    // меняем и цвет текста, чтобы он не сливался с фоном
    text.style.color = circle.dataset.text;
    colorInput.value = circle.dataset.text;
  };
});

function togglePopup() {
  popup.classList.toggle('open');
}

document.querySelector('#login').onclick = togglePopup;
document.querySelector('#popup-close').onclick = togglePopup;

document.querySelector('#panel-toggle').onclick = () => {
  document.querySelector('#panel').classList.toggle('hidden');
};
