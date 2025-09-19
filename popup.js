// CPF Generation Logic (converted from Python)
function generateCPF(formatted = false) {
    // Generate the first 9 digits
    const cpf = [];
    for (let i = 0; i < 9; i++) {
        cpf.push(Math.floor(Math.random() * 10));
    }

    // Calculate first check digit
    let sum1 = 0;
    for (let i = 0; i < 9; i++) {
        sum1 += (10 - i) * cpf[i];
    }
    let digit1 = (sum1 * 10) % 11;
    digit1 = digit1 === 10 ? 0 : digit1;
    cpf.push(digit1);

    // Calculate second check digit
    let sum2 = 0;
    for (let i = 0; i < 10; i++) {
        sum2 += (11 - i) * cpf[i];
    }
    let digit2 = (sum2 * 10) % 11;
    digit2 = digit2 === 10 ? 0 : digit2;
    cpf.push(digit2);

    if (formatted) {
        return `${cpf.slice(0, 3).join('')}.${cpf.slice(3, 6).join('')}.${cpf.slice(6, 9).join('')}-${cpf.slice(9).join('')}`;
    } else {
        return cpf.join('');
    }
}

// DOM Elements
const cpfDisplay = document.getElementById('cpfDisplay');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const formatToggle = document.getElementById('formatToggle');
const copyNotification = document.getElementById('copyNotification');

let currentCPF = '';

// Generate CPF function
function generate() {
    const formatted = formatToggle.checked;
    currentCPF = generateCPF(formatted);
    cpfDisplay.textContent = currentCPF;
    copyBtn.disabled = false;
}

// Copy to clipboard function
async function copyToClipboard() {
    try {
        await navigator.clipboard.writeText(currentCPF);
        showCopyNotification();
    } catch (err) {
        console.error('Failed to copy: ', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = currentCPF;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showCopyNotification();
    }
}

// Show copy notification
function showCopyNotification() {
    copyNotification.style.display = 'block';
    setTimeout(() => {
        copyNotification.style.display = 'none';
    }, 2000);
}

// Event Listeners
generateBtn.addEventListener('click', generate);
copyBtn.addEventListener('click', copyToClipboard);

// Regenerate when format changes
formatToggle.addEventListener('change', () => {
    if (currentCPF) {
        generate();
    }
});

// Generate initial CPF
generate(); 