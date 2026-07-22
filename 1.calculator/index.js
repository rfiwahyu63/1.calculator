const buttonsEl = document.querySelectorAll("button")

const displayEl = document.getElementById("display")

for (let i=0; i < buttonsEl.length; i++){
  buttonsEl[i].addEventListener("click", () => {
  const buttonValue = buttonsEl[i].textContent.trim();
  console.log(buttonValue)

  if (buttonValue === "C") {
    clearDisplay();
  } else if (buttonValue === "=") {
    calculateDisplay();
  } else if (buttonValue === "DEL") {
    sliceDisplay();
  } else {
    appendValue(buttonValue);
  }

  })
}

function clearDisplay () {
  displayEl.value = "";
}

function calculateDisplay () {
  displayEl.value = eval(displayEl.value);
}

function sliceDisplay () {
  if ( displayEl.value.length > 0 )
  displayEl.value = displayEl.value.slice (0,-1)
}

const operator = ["*","/","+","-"]
function appendValue (buttonValue) {
  const lastChar = displayEl.value.slice(-1);
  if ( operator.includes(lastChar) && operator.includes (buttonValue)) {
    return
  }
  displayEl.value += buttonValue;
}