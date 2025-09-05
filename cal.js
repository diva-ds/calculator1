// Get the display element
let display = document.getElementById('display');

// Function to append value to the display
function appendValue(value) {
  display.value += value;
}

// Function to clear the display
function clearDisplay() {
  display.value = '';
}

// Function to delete the last character
function deleteChar() {
  display.value = display.value.slice(0, -1);
}

// Function to calculate the result
function calculateResult() {
  try {
    // Replace × and ÷ with * and /
    let expression = display.value.replace(/÷/g, '/').replace(/×/g, '*');
    display.value = eval(expression);
  } catch {
    display.value = 'Error';
  }
}