// Seleção de elementos do DOM
let numberButtons = document.querySelectorAll('.number-value');
let operationButtons = document.querySelectorAll('.operation');
let equalsButton = document.querySelector('#equals');
let clearButton = document.querySelector('#clear');
const inputDisplay = document.querySelector('#display');
let decimalButton = document.querySelector('#decimal');
let backspaceButton = document.querySelector('#backspace');
let percentageButton = document.querySelector('#percentage');
let modesButton = document.querySelector('#modes');

// Variáveis de estado da calculadora
let currentInput = '';
let previousInput = '';
let currentOperation = null;

// Configuração inicial do display
inputDisplay.value = '0';

// Evento para botões numéricos
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Se o display mostrar '0', substituímos pelo novo número
        // Se já houver algo, concatenamos
        if (currentInput === '0') {
            currentInput = button.textContent;
        } else {
            currentInput += button.textContent;
        }
        inputDisplay.value = currentInput;
    });
});

// Evento para botões de operação (+, -, x, ÷)
operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentInput === '') return;
        
        if (previousInput !== '') {
            calculate();
        }
        
        currentOperation = button.textContent;
        previousInput = currentInput;
        currentInput = '';
    });
});

// Evento para o botão de igual (=)
equalsButton.addEventListener('click', () => {
    if (currentInput === '' || previousInput === '' || !currentOperation) return;
    calculate();
});

// Evento para o botão de limpar (C ou AC)
clearButton.addEventListener('click', () => {
    currentInput = '';
    previousInput = '';
    currentOperation = null;
    inputDisplay.value = '0';
});

// Evento para o Backspace (Apagar último dígito)
backspaceButton.addEventListener('click', () => {
    if (currentInput === '' || currentInput === '0') return;

    // Remove o último caractere
    currentInput = currentInput.slice(0, -1);

    // Se ficar vazio, volta para '0'
    inputDisplay.value = currentInput === '' ? '0' : currentInput;
});

// Evento para porcentagem (%)
percentageButton.addEventListener('click', () => {
    if (currentInput === '') return;
    currentInput = (parseFloat(currentInput) / 100).toString();
    inputDisplay.value = currentInput;
});

// Evento para decimal/ponto (.)
decimalButton.addEventListener('click', () => {
    // Evita adicionar mais de um ponto no mesmo número
    if (currentInput.includes('.')) return;
    
    if (currentInput === '') {
        currentInput = '0.';
    } else {
        currentInput += '.';
    }
    inputDisplay.value = currentInput;
});

// Função principal de cálculo
function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (currentOperation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case 'x':
        case '*':
            result = prev * current;
            break;
        case '÷':
        case '/':
            if (current === 0) {
                alert("Não é possível dividir por zero");
                clearButton.click();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    // O resultado vira o currentInput para permitir apagar com backspace ou continuar a conta
    currentInput = result.toString();
    inputDisplay.value = currentInput;
    
    // Reseta o estado para a próxima operação
    previousInput = '';
    currentOperation = null;
}

// Botão de modos (exemplo de alerta)
modesButton.addEventListener('click', () => {
    alert("Troca de modo ainda não implementada.");
});
