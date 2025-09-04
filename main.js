const input = document.querySelector("#inputId"); 
const keyboard = document.querySelector("#keyboardId");

let keyboardText = '';

const keysMain = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'backspace'],
    ['caps', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'enter'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
    ['space']
];

const shiftMap = {
    '1': '!', '2': '@', '3': '#', '4': '$', '5': '%',
    '6': '^', '7': '&', '8': '*', '9': '(', '0': ')',
    ',': '<', '.': '>', '/': '?', ';': ':', "'": '"',
    '[': '{', ']': '}', '\\': '|', '`': '~', '-': '_', '=': '+'
};

let isCaps = false;
let isShift = false;

function generateKeyboard() {
    keyboard.innerHTML = '';
    keysMain.forEach(row => {
        const keyboardRow = document.createElement('div');
        keyboardRow.className = 'keyboard-row';

        row.forEach(key => {
            const keyButton = document.createElement('div');
            keyButton.className = 'key';
            keyButton.dataset.key = key;

            switch(key) {
                case 'shift':
                    keyButton.classList.add('shift');
                    keyButton.textContent = 'Shift';
                    break;
                case 'caps':
                    keyButton.classList.add('caps');
                    keyButton.textContent = 'Caps';
                    break;
                case 'backspace':
                    keyButton.classList.add('backspace');
                    keyButton.textContent = '⌫';
                    break;
                case 'enter':
                    keyButton.classList.add('enter');
                    keyButton.textContent = 'Enter';
                    break;
                case 'space':
                    keyButton.classList.add('space');
                    keyButton.textContent = 'Space';
                    break;
                default:
                    keyButton.textContent = key;
            }

            keyButton.addEventListener('click', handleKeyClick);
            keyboardRow.appendChild(keyButton);
        });
        
        keyboard.appendChild(keyboardRow);
    });
    updateKeyboard();
}

function handleKeyClick(event) {
    const key = event.target.dataset.key;
    
    switch(key) {
        case 'shift':
            isShift = !isShift;
            break;
        case 'caps':
            isCaps = !isCaps;
            break;
        case 'backspace':
            keyboardText = keyboardText.slice(0, -1);
            break;
        case 'space':
            keyboardText += ' ';
            break;
        case 'enter':
            keyboardText += '\n';
            break;
        default:
            let charToAdd = key;
            
            if (isShift) {
                charToAdd = shiftMap[key] || key.toUpperCase();
                isShift = false;
            } else if (isCaps) {
                charToAdd = key.toUpperCase();
            }
            
            keyboardText += charToAdd;
    }

    if (input) {
        input.value = keyboardText;
    }
    
    updateKeyboard();
}

function updateKeyboard() {
    document.querySelectorAll('.key').forEach(keyElement => {
        const key = keyElement.dataset.key;
        
        keyElement.style.backgroundColor = '';
        keyElement.style.color = '';
        
        if (key === 'shift' && isShift) {
            keyElement.style.backgroundColor = '#ffcc00';
        }
        if (key === 'caps' && isCaps) {
            keyElement.style.backgroundColor = '#ffcc00';
        }
        
        if (isShift && !['shift', 'caps', 'backspace', 'enter', 'space'].includes(key)) {
            const shiftedChar = shiftMap[key] || key.toUpperCase();
            keyElement.textContent = shiftedChar;
        } else if (!isShift && !['shift', 'caps', 'backspace', 'enter', 'space'].includes(key)) {
            keyElement.textContent = key;
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    generateKeyboard();
});