// Web Calculator JavaScript
let currentInput = '';
let previousInput = '';
let operation = '';
let shouldResetDisplay = false;
let history = [];

// Initialize the calculator
document.addEventListener('DOMContentLoaded', function() {
    loadHistory();
    updateDisplay();
});

// Number and decimal input
function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    
    if (num === '.' && currentInput.includes('.')) {
        return; // Prevent multiple decimal points
    }
    
    currentInput += num;
    updateDisplay();
}

// Set operation
function setOperation(op) {
    if (currentInput === '' && op !== 'sqrt') {
        return;
    }
    
    if (previousInput !== '' && currentInput !== '' && operation !== '') {
        calculate();
    }
    
    operation = op;
    previousInput = currentInput;
    currentInput = '';
    
    if (op === 'sqrt') {
        calculate();
    }
}

// Calculate result
function calculate() {
    if (operation === '' || (currentInput === '' && operation !== 'sqrt')) {
        return;
    }
    
    const num1 = parseFloat(previousInput);
    const num2 = parseFloat(currentInput);
    let result;
    let expression;
    
    try {
        switch (operation) {
            case 'add':
                result = num1 + num2;
                expression = `${num1} + ${num2} = ${result}`;
                break;
            case 'subtract':
                result = num1 - num2;
                expression = `${num1} - ${num2} = ${result}`;
                break;
            case 'multiply':
                result = num1 * num2;
                expression = `${num1} × ${num2} = ${result}`;
                break;
            case 'divide':
                if (num2 === 0) {
                    throw new Error('Cannot divide by zero!');
                }
                result = num1 / num2;
                expression = `${num1} ÷ ${num2} = ${result}`;
                break;
            case 'power':
                result = Math.pow(num1, num2);
                expression = `${num1} ^ ${num2} = ${result}`;
                break;
            case 'sqrt':
                if (num1 < 0) {
                    throw new Error('Cannot calculate square root of negative number!');
                }
                result = Math.sqrt(num1);
                expression = `√${num1} = ${result}`;
                break;
            case 'percentage':
                if (num2 === 0) {
                    throw new Error('Cannot calculate percentage with zero as base!');
                }
                result = (num1 / num2) * 100;
                expression = `${num1} is ${result}% of ${num2}`;
                break;
            default:
                return;
        }
        
        // Add to history
        addToHistory(expression);
        
        // Update display
        currentInput = result.toString();
        previousInput = '';
        operation = '';
        shouldResetDisplay = true;
        updateDisplay();
        
    } catch (error) {
        showError(error.message);
    }
}

// Manual calculation
function calculateManual() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const operation = document.getElementById('operation').value;
    
    if (!num1 || (!num2 && operation !== 'sqrt')) {
        showError('Please enter valid numbers');
        return;
    }
    
    const data = {
        operation: operation,
        num1: parseFloat(num1),
        num2: parseFloat(num2) || 0
    };
    
    fetch('/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            const expression = `${data.num1 || ''} ${getOperationSymbol(operation)} ${data.num2 || ''} = ${data.result}`;
            addToHistory(expression);
            document.getElementById('result').value = data.result;
            clearManualInputs();
        } else {
            showError(data.error);
        }
    })
    .catch(error => {
        showError('An error occurred while calculating');
        console.error('Error:', error);
    });
}

// Get operation symbol for display
function getOperationSymbol(op) {
    const symbols = {
        'add': '+',
        'subtract': '-',
        'multiply': '×',
        'divide': '÷',
        'power': '^',
        'percentage': '%'
    };
    return symbols[op] || op;
}

// Clear all
function clearAll() {
    currentInput = '';
    previousInput = '';
    operation = '';
    updateDisplay();
}

// Clear entry
function clearEntry() {
    currentInput = '';
    updateDisplay();
}

// Update display
function updateDisplay() {
    document.getElementById('result').value = currentInput || '0';
}

// Add to history
function addToHistory(expression) {
    history.unshift(expression);
    if (history.length > 50) {
        history.pop();
    }
    saveHistory();
    updateHistoryDisplay();
}

// Update history display
function updateHistoryDisplay() {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = '';
    
    history.forEach(item => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.textContent = item;
        historyList.appendChild(div);
    });
}

// Clear history
function clearHistory() {
    history = [];
    saveHistory();
    updateHistoryDisplay();
}

// Save history to localStorage
function saveHistory() {
    localStorage.setItem('calculatorHistory', JSON.stringify(history));
}

// Load history from localStorage
function loadHistory() {
    const saved = localStorage.getItem('calculatorHistory');
    if (saved) {
        history = JSON.parse(saved);
        updateHistoryDisplay();
    }
}

// Clear manual inputs
function clearManualInputs() {
    document.getElementById('num1').value = '';
    document.getElementById('num2').value = '';
    document.getElementById('operation').value = 'add';
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
    
    setTimeout(() => {
        errorDiv.classList.remove('show');
    }, 3000);
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9' || key === '.') {
        appendNumber(key);
    } else if (key === '+') {
        setOperation('add');
    } else if (key === '-') {
        setOperation('subtract');
    } else if (key === '*') {
        setOperation('multiply');
    } else if (key === '/') {
        setOperation('divide');
    } else if (key === '^') {
        setOperation('power');
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearAll();
    } else if (key === 'Backspace') {
        clearEntry();
    }
});
