function green() {
  document.body.style.backgroundColor = "green";
}
function red() {
  document.body.style.backgroundColor = "red";
}
function blue() {
  document.body.style.backgroundColor = "blue";
}

function random() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
}
