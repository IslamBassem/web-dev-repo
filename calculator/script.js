
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentExpression = "";


function updateDisplay(value) {
    display.value = value;
}

function handleInput(value) {
    currentExpression += value;
    updateDisplay(currentExpression);
}

function clearCalculator() {
    currentExpression = "";
    updateDisplay("");
}

function deleteLastChar() {
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay(currentExpression);
}

function calculateResult() {
    try {
        let result = eval(currentExpression); 
        currentExpression = String(result);
        updateDisplay(currentExpression);
    } catch (error) {
        updateDisplay("Error");
        currentExpression = "";
    }
}


buttons.forEach(button => {
    button.addEventListener('click', () => {
        
        const action = button.getAttribute('data-action');
        const value = button.getAttribute('data-val');

        if (action === 'clear') {
            clearCalculator();
        } 
        else if (action === 'delete') {
            deleteLastChar();
        } 
        else if (action === 'calculate') {
            calculateResult();
        } 
        else {
            handleInput(value);
        }
        
    });
});