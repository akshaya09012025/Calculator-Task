// Calculator Class using DOM Manipulation
class Calculator {
    constructor() {
        // DOM Elements
        this.display = document.getElementById('display');
        this.numberButtons = document.querySelectorAll('.number-btn');
        this.operatorButtons = document.querySelectorAll('.operator-btn');
        this.clearButton = document.getElementById('clear');
        this.deleteButton = document.getElementById('delete');
        this.equalsButton = document.getElementById('equals');

        // Calculator State
        this.previousValue = '';
        this.currentValue = '';
        this.operator = null;

        // Initialize Event Listeners
        this.init();
    }

    init() {
        // Number button click events
        this.numberButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleNumberClick(e.target.dataset.number);
            });
        });

        // Operator button click events
        this.operatorButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleOperatorClick(e.target.dataset.operator);
            });
        });

        // Clear button
        this.clearButton.addEventListener('click', () => this.clear());

        // Delete button
        this.deleteButton.addEventListener('click', () => this.delete());

        // Equals button
        this.equalsButton.addEventListener('click', () => this.calculate());

        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }

    handleNumberClick(number) {
        // Prevent multiple decimal points
        if (number === '.' && this.currentValue.includes('.')) {
            return;
        }

        // Prevent leading zeros (except for decimals)
        if (this.currentValue === '0' && number !== '.') {
            this.currentValue = number;
        } else {
            this.currentValue += number;
        }

        this.updateDisplay();
    }

    handleOperatorClick(op) {
        // If no current value, do nothing
        if (this.currentValue === '') {
            return;
        }

        // If there's a previous value and operator, calculate first
        if (this.previousValue !== '' && this.operator) {
            this.calculate();
        } else {
            this.previousValue = this.currentValue;
        }

        this.operator = op;
        this.currentValue = '';
    }

    calculate() {
        // Need both values and operator to calculate
        if (this.previousValue === '' || this.currentValue === '' || !this.operator) {
            return;
        }

        let result;
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue);

        switch (this.operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                result = current !== 0 ? prev / current : 'Error';
                break;
            case '%':
                result = prev % current;
                break;
            default:
                return;
        }

        this.currentValue = result.toString();
        this.previousValue = '';
        this.operator = null;
        this.updateDisplay();
    }

    clear() {
        this.previousValue = '';
        this.currentValue = '';
        this.operator = null;
        this.updateDisplay();
    }

    delete() {
        // Remove the last digit from current value
        this.currentValue = this.currentValue.toString().slice(0, -1);
        this.updateDisplay();
    }

    updateDisplay() {
        // Show current value or default to 0
        const displayValue = this.currentValue || '0';
        this.display.textContent = displayValue;
    }

    handleKeyPress(e) {
        const key = e.key;

        // Number keys
        if (key >= '0' && key <= '9' || key === '.') {
            this.handleNumberClick(key);
        }

        // Operators
        if (key === '+' || key === '-') {
            this.handleOperatorClick(key);
        }

        if (key === '*') {
            e.preventDefault();
            this.handleOperatorClick('*');
        }

        if (key === '/') {
            e.preventDefault();
            this.handleOperatorClick('/');
        }

        if (key === '%') {
            this.handleOperatorClick('%');
        }

        // Enter or = for equals
        if (key === 'Enter' || key === '=') {
            e.preventDefault();
            this.calculate();
        }

        // Backspace for delete
        if (key === 'Backspace') {
            e.preventDefault();
            this.delete();
        }

        // Escape for clear
        if (key === 'Escape') {
            this.clear();
        }
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});
