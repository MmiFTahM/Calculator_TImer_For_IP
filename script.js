// Calculator
function press(val) {
  document.getElementById("display").value += val;
}

function calculate() {
  let result = eval(document.getElementById("display").value);
  document.getElementById("display").value = result;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

// Timer
let sec = 0;
let timer;

function start() {
  if (!timer) {
    timer = setInterval(() => {
      sec++;

      let h = Math.floor(sec / 3600);
      let m = Math.floor((sec % 3600) / 60);
      let s = sec % 60;

      document.getElementById("time").innerText =
        String(h).padStart(2, '0') + ":" +
        String(m).padStart(2, '0') + ":" +
        String(s).padStart(2, '0');
    }, 1000);
  }
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  clearInterval(timer);
  timer = null;
  sec = 0;
  document.getElementById("time").innerText = "00:00:00";
}