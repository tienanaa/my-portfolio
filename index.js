let point = 0;
let pointDesc = document.getElementById("my-point").innerHTML;
function getPoint() {
  point += 1;
  document.getElementById("my-point").textContent = pointDesc + " " + point;
}

document.getElementById("my-point").textContent = pointDesc + " " + point;
