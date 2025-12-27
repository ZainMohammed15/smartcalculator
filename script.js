let display = document.getElementById("display");

function add(val) {
  display.value += val;
}

function clearAll() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function equals() {
  try {
    display.value = eval(display.value);
  } catch (e) {
    display.value = "error";
  }
}