const homeEl = document.getElementById("home-el");
const guestEl = document.getElementById("guest-el");

let x = 0;
let y = 0;
function homeScore1() {
  x += 1;
  homeEl.textContent = x;
}
function homeScore2() {
  x += 2;
  homeEl.textContent = x;
}
function homeScore3() {
  x += 3;
  homeEl.textContent = x;
}
function guestScore1() {
  y += 1;
  guestEl.textContent = y;
}
function guestScore2() {
  y += 2;
  guestEl.textContent = y;
}
function guestScore3() {
  y += 3;
  guestEl.textContent = y;
}
