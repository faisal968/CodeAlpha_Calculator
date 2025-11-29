class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.history = document.getElementById('history');
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = null;
        this.waitingForNewInput = false;
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', () => {
                const { number, operator, action } = button.dataset;
                
                if (number !== undefined) {
                    this.inputNumber(number);
                } else if (operator !== undefined) {
                    this.inputOperator(operator);
                } else if (action !== undefined) {
                    this.handleAction(action);
                }
            });
        });

        document.addEventListener('keydown', (event) => {
            this.handleKeyboardInput(event);
        });
    }

    handleKeyboardInput(event) {
        const key = event.key;
        
        if (/[0-9]/.test(key)) {
            this.inputNumber(key);
        }
        else if (key === '.') {
            this.inputNumber('.');
        }
        else if (['+', '-', '*', '/'].includes(key)) {
            let operator;
            switch(key) {
                case '+': operator = '+'; break;
                case '-': operator = '−'; break;
                case '*': operator = '×'; break;
                case '/': operator = '÷'; break;
            }
            this.inputOperator(operator);
        }
        else if (key === 'Enter' || key === '=') {
            this.handleAction('equals');
        }
        else if (key === 'Escape') {
            this.handleAction('clear');
        }
        else if (key === 'Backspace') {
            this.handleAction('backspace');
        }
    }

    inputNumber(num) {
        if (this.waitingForNewInput) {
            this.currentInput = num;
            this.waitingForNewInput = false;
        } else {
            this.currentInput = this.currentInput === '0' ? num : this.currentInput + num;
        }
        this.updateDisplay();
    }

    inputOperator(nextOperator) {
        const inputValue = parseFloat(this.currentInput);

        if (this.previousInput === '') {
            this.previousInput = this.currentInput;
        } else if (this.operator) {
            const result = this.calculate();
            this.currentInput = `${result}`;
            this.previousInput = `${result}`;
        }

        this.waitingForNewInput = true;
        this.operator = nextOperator;
        this.updateHistory();
    }

    calculate() {
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        
        if (isNaN(prev) || isNaN(current)) return 0;

        let result;
        switch (this.operator) {
            case '+':
                result = prev + current;
                break;
            case '−':
                result = prev - current;
                break;
            case '×':
                result = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert("Cannot divide by zero!");
                    return 0;
                }
                result = prev / current;
                break;
            default:
                return current;
        }
        return Math.round(result * 100000000) / 100000000;
    }

    handleAction(action) {
        switch (action) {
            case 'clear':
                this.clear();
                break;
            case 'clear-entry':
                this.clearEntry();
                break;
            case 'backspace':
                this.backspace();
                break;
            case 'equals':
                this.equals();
                break;
        }
    }

    clear() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = null;
        this.waitingForNewInput = false;
        this.updateDisplay();
        this.updateHistory();
    }

    clearEntry() {
        this.currentInput = '0';
        this.updateDisplay();
    }

    backspace() {
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
        }
        this.updateDisplay();
    }

    equals() {
        if (this.operator && !this.waitingForNewInput) {
            const result = this.calculate();
            this.currentInput = `${result}`;
            this.operator = null;
            this.previousInput = '';
            this.waitingForNewInput = true;
            this.updateDisplay();
            this.updateHistory();
        }
    }

    updateDisplay() {
        this.display.textContent = this.currentInput;
        this.display.classList.add('display-update');
        setTimeout(() => {
            this.display.classList.remove('display-update');
        }, 200);
    }

    updateHistory() {
        if (this.operator) {
            this.history.textContent = `${this.previousInput} ${this.operator}`;
        } else {
            this.history.textContent = '';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});